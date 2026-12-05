#!/usr/bin/env python3
"""按青萍型号规则生成产品型号（型号同时作为 SKU），可写入产品型号主表。

格式：QP-<代号>-<版本>-<功能><通信><定制>[<颜色>]，颜色可省略，如 QP-DANY-1-AWAB 或 QP-DANY-1-AWA。
代号、功能、通信、颜色、定制映射维护在 scripts/model_rules.py。
"""

import argparse
import sqlite3
import sys
from pathlib import Path

from model_rules import COMM_CODES, CUSTOM_CODES, FUNCTION_CODES, build_model

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_DB = REPO_ROOT / "db" / "qingcatalog.sqlite3"


def main() -> int:
    parser = argparse.ArgumentParser(description="生成符合青萍型号规则的产品型号。")
    parser.add_argument("--code", required=True, help="已登记的产品代号，如 DANY")
    parser.add_argument("--version", required=True, help="版本号 1–9")
    parser.add_argument("--function", default="A",
                        help=f"功能代码：{' / '.join(FUNCTION_CODES)}（默认 A）")
    parser.add_argument("--comm", required=True,
                        help=f"通信代码：{' / '.join(COMM_CODES)}")
    parser.add_argument("--color", default="",
                        help="颜色代码，如 W / B / S；可省略")
    parser.add_argument("--custom", required=True,
                        help=f"定制代码：{' / '.join(CUSTOM_CODES)}")
    parser.add_argument("--db", type=Path, default=DEFAULT_DB,
                        help=f"数据库路径（默认 {DEFAULT_DB}）")
    parser.add_argument("--insert", action="store_true",
                        help="将生成结果写入 product_models 主表")
    parser.add_argument("--note", help="写入主表时附带的备注")
    args = parser.parse_args()

    model, error = build_model(
        args.code, args.version, args.comm, args.color, args.custom, function=args.function
    )
    if error:
        print(f"错误：{error}", file=sys.stderr)
        return 1

    if args.insert:
        db_path = args.db.resolve()
        if not db_path.is_file():
            print(f"错误：找不到数据库 {db_path}，请先运行 scripts/init_db.py",
                  file=sys.stderr)
            return 1
        conn = sqlite3.connect(db_path)
        try:
            try:
                cursor = conn.execute(
                    "INSERT INTO product_models (model, note) VALUES (?, ?)",
                    (model, args.note),
                )
                conn.commit()
            except sqlite3.IntegrityError as exc:
                print(f"错误：写入型号主表失败：{exc}", file=sys.stderr)
                return 1
        finally:
            conn.close()
        print(f"已写入型号主表：id={cursor.lastrowid}")

    print(f"型号: {model}")
    print(f"SKU:  {model}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
