#!/usr/bin/env python3
"""校验产品型号主表与产品 SKU 是否符合《青萍产品型号规则》。

新规则：QP-<代号>-<两位版本>-<通信>，完整 SKU 追加 -<颜色>。
scheme = 'legacy' 的主表记录沿用旧编号，跳过格式校验。
"""

import argparse
import re
import sqlite3
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_DB = REPO_ROOT / "db" / "qingcatalog.sqlite3"
SKU_SUFFIX_RE = re.compile(r"^[A-Z]{2}$")
COMM_CODES = {"WF", "TH", "LT", "SG", "LR"}


def main() -> int:
    parser = argparse.ArgumentParser(description="校验产品型号主表、型号与 SKU。")
    parser.add_argument("--db", type=Path, default=DEFAULT_DB,
                        help=f"数据库路径（默认 {DEFAULT_DB}）")
    args = parser.parse_args()

    db_path = args.db.resolve()
    if not db_path.is_file():
        print(f"错误：找不到数据库 {db_path}，请先运行 scripts/init_db.py", file=sys.stderr)
        return 1

    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA query_only = ON")
    try:
        codes = {row["code"]: row for row in conn.execute("SELECT * FROM product_codes")}
        colors = {row["code"] for row in conn.execute("SELECT code FROM color_codes")}
        models = conn.execute("SELECT * FROM product_models ORDER BY id").fetchall()
        products = conn.execute(
            """
            SELECT p.slug, p.sku, m.model, m.scheme
            FROM products AS p
            JOIN product_models AS m ON m.id = p.model_id
            ORDER BY p.sort_order, p.slug
            """
        ).fetchall()
    finally:
        conn.close()

    errors = []
    warnings = []
    standard_models = 0
    legacy_models = 0

    for model in models:
        if model["scheme"] == "legacy":
            legacy_models += 1
            if not (model["model"] or "").strip():
                errors.append(f"型号主表 #{model['id']}: 旧型号不能为空")
            continue

        standard_models += 1
        code = model["code"]
        version = model["version"]
        comm = model["comm_code"]
        expected = f"QP-{code}-{version:02d}-{comm}" if version is not None else None

        if expected is None or model["model"] != expected:
            errors.append(
                f"型号主表 #{model['id']}: 型号 {model['model']!r} 与 "
                f"代号/版本/通信组合不一致，应为 {expected!r}"
            )
        registered = codes.get(code)
        if not registered:
            errors.append(f"型号主表 #{model['id']}: 代号 {code} 未登记")
        elif not registered["is_active"]:
            errors.append(f"型号主表 #{model['id']}: 代号 {code} 已停用")
        if comm not in COMM_CODES:
            errors.append(
                f"型号主表 #{model['id']}: 通信代码 {comm} 不在枚举 "
                f"WF / TH / LT / SG / LR 内"
            )
        if version is None or not 1 <= version <= 99:
            errors.append(f"型号主表 #{model['id']}: 版本必须为 01–99")

    for product in products:
        slug = product["slug"]
        model = product["model"]
        sku = product["sku"]

        if product["scheme"] == "standard":
            if not sku:
                warnings.append(f"{slug}: 尚未填写完整 SKU（型号 + 颜色）")
                continue
            prefix = f"{model}-"
            if not sku.startswith(prefix):
                errors.append(f"{slug}: SKU {sku!r} 应以型号 {model}- 开头")
                continue
            color = sku[len(prefix):]
            if not SKU_SUFFIX_RE.match(color):
                errors.append(f"{slug}: SKU {sku!r} 的颜色代码必须为两位大写字母")
            elif color not in colors:
                errors.append(f"{slug}: 颜色代码 {color} 未登记，请先写入 color_codes")

    skus = {}
    for product in products:
        if product["sku"]:
            skus.setdefault(product["sku"], []).append(product["slug"])
    for sku, slugs in skus.items():
        if len(slugs) > 1:
            errors.append(f"SKU {sku} 被多个产品重复使用：{', '.join(slugs)}")

    if errors:
        print(f"型号校验未通过，共 {len(errors)} 项问题：")
        for error in errors:
            print(f"  - {error}")
        return 1

    print(
        f"型号主表校验通过：新规则 {standard_models} 条，旧编号 {legacy_models} 条；"
        f"产品 SKU 校验 {len(products)} 个。"
    )
    if warnings:
        print(f"提示：{len(warnings)} 项待补充：")
        for warning in warnings:
            print(f"  - {warning}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
