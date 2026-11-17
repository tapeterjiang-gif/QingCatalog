#!/usr/bin/env python3
"""按型号规则生成产品型号与完整 SKU，可写入产品型号主表。

新规则：QP-<代号>-<两位版本>-<通信>，完整 SKU 追加 -<颜色>。
"""

import argparse
import re
import sqlite3
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_DB = REPO_ROOT / "db" / "qingcatalog.sqlite3"
CODE_RE = re.compile(r"^[A-Z][A-Z0-9]*$")
COMM_CODES = {"WF", "TH", "LT", "SG", "LR"}


def main() -> int:
    parser = argparse.ArgumentParser(description="生成符合青萍型号规则的产品型号与 SKU。")
    parser.add_argument("--db", type=Path, default=DEFAULT_DB,
                        help=f"数据库路径（默认 {DEFAULT_DB}）")
    parser.add_argument("--code", required=True, help="已登记的产品代号，如 GOOSE")
    parser.add_argument("--version", required=True, help="版本号 01–99，如 01")
    parser.add_argument("--comm", required=True, help="通信代码，如 WF / TH / LT / SG / LR")
    parser.add_argument("--color", help="颜色代码；提供后生成完整 SKU，如 WH / BK")
    parser.add_argument("--insert", action="store_true",
                        help="将生成结果写入 product_models 主表")
    parser.add_argument("--note", help="写入主表时附带的备注")
    args = parser.parse_args()

    code = args.code.strip().upper()
    comm = args.comm.strip().upper()
    color = args.color.strip().upper() if args.color else None

    if not CODE_RE.match(code):
        print("错误：代号须为英文大写字母开头，仅含大写字母和数字", file=sys.stderr)
        return 1
    if not re.fullmatch(r"\d{1,2}", args.version.strip()) or not 1 <= int(args.version) <= 99:
        print("错误：版本号须为 01–99", file=sys.stderr)
        return 1
    version = int(args.version)

    db_path = args.db.resolve()
    if not db_path.is_file():
        print(f"错误：找不到数据库 {db_path}，请先运行 scripts/init_db.py", file=sys.stderr)
        return 1

    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    try:
        registered = conn.execute(
            "SELECT is_active FROM product_codes WHERE code = ?", (code,)
        ).fetchone()
        color_ok = (
            conn.execute("SELECT 1 FROM color_codes WHERE code = ?", (color,)).fetchone()
            if color else None
        )

        if not registered:
            print(f"错误：代号 {code} 尚未登记，请先写入 product_codes", file=sys.stderr)
            return 1
        if not registered["is_active"]:
            print(f"错误：代号 {code} 已停用，不能用于新产品", file=sys.stderr)
            return 1
        if comm not in COMM_CODES:
            print(
                f"错误：通信代码 {comm} 不在枚举 WF / TH / LT / SG / LR 内",
                file=sys.stderr,
            )
            return 1
        if color and not color_ok:
            print(f"错误：颜色代码 {color} 未登记，请先写入 color_codes", file=sys.stderr)
            return 1

        model = f"QP-{code}-{version:02d}-{comm}"
        sku = f"{model}-{color}" if color else None

        if args.insert:
            try:
                cursor = conn.execute(
                    """
                    INSERT INTO product_models (scheme, code, version, comm_code, model, note)
                    VALUES ('standard', ?, ?, ?, ?, ?)
                    """,
                    (code, version, comm, model, args.note),
                )
                conn.commit()
            except sqlite3.IntegrityError as exc:
                print(f"错误：写入型号主表失败：{exc}", file=sys.stderr)
                return 1
            print(f"已写入型号主表：id={cursor.lastrowid}")
    finally:
        conn.close()

    print(f"型号: {model}")
    if sku:
        print(f"SKU:  {sku}")
    else:
        print("SKU:  需指定颜色后生成，如 --color WH")
    return 0


if __name__ == "__main__":
    sys.exit(main())
