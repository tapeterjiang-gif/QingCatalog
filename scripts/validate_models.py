#!/usr/bin/env python3
"""校验产品型号是否符合青萍型号规则。

型号格式：QP-<代号>-<版本>-<功能><通信><定制>[<颜色>]，颜色可省略。
代号、功能、通信、颜色、定制映射维护在 scripts/model_rules.py；历史型号保留原编号，不按新规则校验。
"""

import argparse
import sqlite3
import sys
from pathlib import Path

from model_rules import is_legacy, parse_model

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_DB = REPO_ROOT / "db" / "qingcatalog.sqlite3"


def main() -> int:
    parser = argparse.ArgumentParser(description="校验产品型号是否符合型号规则。")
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
        models = conn.execute(
            "SELECT id, model FROM product_models ORDER BY id"
        ).fetchall()
        products = conn.execute(
            """
            SELECT p.slug, m.model
            FROM products AS p
            JOIN product_models AS m ON m.id = p.model_id
            ORDER BY p.sort_order, p.slug
            """
        ).fetchall()
    finally:
        conn.close()

    errors = []
    legacy_count = 0
    new_count = 0

    for model in models:
        value = (model["model"] or "").strip()
        if not value:
            errors.append(f"型号主表 #{model['id']}: 型号不能为空")
            continue
        if is_legacy(value):
            legacy_count += 1
            continue
        if not parse_model(value):
            errors.append(
                f"型号主表 #{model['id']}: {value} 不符合型号规则 "
                "QP-<代号>-<版本>-<功能><通信><定制>[<颜色>]，或使用了未登记代码"
            )
            continue
        new_count += 1

    for product in products:
        if not (product["model"] or "").strip():
            errors.append(f"{product['slug']}: 未关联有效型号")

    if errors:
        print(f"型号校验未通过，共 {len(errors)} 项问题：")
        for error in errors:
            print(f"  - {error}")
        return 1

    print(
        f"型号校验通过：{len(models)} 条型号"
        f"（新规则 {new_count}，历史型号 {legacy_count}）；"
        f"产品关联 {len(products)} 个。"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
