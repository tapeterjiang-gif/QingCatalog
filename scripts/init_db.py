#!/usr/bin/env python3
"""用 db/schema.sql 与 db/seed.sql 初始化 QingCatalog SQLite 数据库。"""

import argparse
import sqlite3
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_DB = REPO_ROOT / "db" / "qingcatalog.sqlite3"
SCHEMA_FILE = REPO_ROOT / "db" / "schema.sql"
SEED_FILE = REPO_ROOT / "db" / "seed.sql"


def main() -> int:
    parser = argparse.ArgumentParser(description="初始化 QingCatalog SQLite 数据库。")
    parser.add_argument("--db", type=Path, default=DEFAULT_DB,
                        help=f"数据库路径（默认 {DEFAULT_DB}）")
    parser.add_argument("--force", action="store_true",
                        help="数据库已存在时删除后重建")
    args = parser.parse_args()

    db_path = args.db.resolve()
    if db_path.exists():
        if not args.force:
            print(f"错误：{db_path} 已存在；如需重建请加 --force", file=sys.stderr)
            return 1
        db_path.unlink()

    db_path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(db_path)
    try:
        conn.execute("PRAGMA foreign_keys = ON")
        conn.executescript(SCHEMA_FILE.read_text(encoding="utf-8"))
        conn.executescript(SEED_FILE.read_text(encoding="utf-8"))
        conn.commit()

        counts = {
            "locales": conn.execute("SELECT COUNT(*) FROM locales").fetchone()[0],
            "products": conn.execute("SELECT COUNT(*) FROM products").fetchone()[0],
            "product_translations": conn.execute("SELECT COUNT(*) FROM product_translations").fetchone()[0],
            "product_models": conn.execute("SELECT COUNT(*) FROM product_models").fetchone()[0],
            "categories": conn.execute("SELECT COUNT(*) FROM categories").fetchone()[0],
            "product_codes": conn.execute("SELECT COUNT(*) FROM product_codes").fetchone()[0],
            "color_codes": conn.execute("SELECT COUNT(*) FROM color_codes").fetchone()[0],
            "spec_definitions": conn.execute("SELECT COUNT(*) FROM spec_definitions").fetchone()[0],
            "sensor_types": conn.execute("SELECT COUNT(*) FROM sensor_types").fetchone()[0],
            "sensors": conn.execute("SELECT COUNT(*) FROM sensors").fetchone()[0],
            "assets": conn.execute("SELECT COUNT(*) FROM assets").fetchone()[0],
            "documents": conn.execute("SELECT COUNT(*) FROM documents").fetchone()[0],
            "faqs": conn.execute("SELECT COUNT(*) FROM faqs").fetchone()[0],
        }
    finally:
        conn.close()

    print(f"数据库已创建：{db_path}")
    for name, count in counts.items():
        print(f"  {name}: {count}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
