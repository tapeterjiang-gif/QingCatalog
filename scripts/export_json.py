#!/usr/bin/env python3
"""从 SQLite 生成公开 JSON：dist/index.json、dist/products/<slug>.json、dist/faqs.json。

展示文本按 locale 输出为对象，如 {"zh-Hans": "...", "en": "..."}；
产品详情文件不含时间戳，内容未变化时不重写，便于 CDN 增量同步。
"""

import argparse
import json
import sqlite3
import sys
from datetime import datetime, timezone
from pathlib import Path

SCHEMA_VERSION = 3
DEFAULT_LOCALE = "zh-Hans"
REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_DB = REPO_ROOT / "db" / "qingcatalog.sqlite3"
DEFAULT_OUT = REPO_ROOT / "dist"


def load_translations(
    conn: sqlite3.Connection, table: str, key_column: str, fields: tuple[str, ...]
) -> dict:
    """读取翻译表，返回 {entity_id: {locale: {field: value}}}。"""
    rows = conn.execute(
        f"SELECT {key_column} AS entity_id, locale, {', '.join(fields)} "
        f"FROM {table} ORDER BY entity_id, locale"
    ).fetchall()
    translations = {}
    for row in rows:
        values = {
            field: row[field]
            for field in fields
            if row[field] is not None and row[field] != ""
        }
        if values:
            translations.setdefault(row["entity_id"], {})[row["locale"]] = values
    return translations


def field_map(translations: dict, entity_id, field: str) -> dict:
    """取某个实体的单字段多语言映射，如 {"zh-Hans": "...", "en": "..."}。"""
    return {
        locale: values[field]
        for locale, values in translations.get(entity_id, {}).items()
        if field in values
    }


def build_product(
    conn: sqlite3.Connection,
    row: sqlite3.Row,
    product_tr: dict,
    category_tr: dict,
    spec_tr: dict,
    sensor_tr: dict,
    asset_tr: dict,
    document_tr: dict,
    faq_tr: dict,
) -> dict:
    product_id = row["id"]

    spec_rows = conn.execute(
        """
        SELECT d.id AS spec_id, d.key, d.group_key, d.unit, d.data_type,
               s.value, s.note
        FROM product_specs AS s
        JOIN spec_definitions AS d ON d.key = s.spec_key
        WHERE s.product_id = ?
        ORDER BY d.sort_order, d.key
        """,
        (product_id,),
    ).fetchall()
    specs = []
    for spec in spec_rows:
        item = {
            "key": spec["key"],
            "group": spec["group_key"],
            "name": field_map(spec_tr, spec["spec_id"], "name"),
            "value": spec["value"],
            "unit": spec["unit"],
            "data_type": spec["data_type"],
        }
        if spec["note"]:
            item["note"] = spec["note"]
        specs.append(item)

    sensor_rows = conn.execute(
        """
        SELECT s.type_key, s.range_min, s.range_max,
               t.unit, s.accuracy, s.resolution
        FROM sensors AS s
        JOIN sensor_types AS t ON t.key = s.type_key
        WHERE s.product_id = ?
        ORDER BY s.sort_order, s.type_key
        """,
        (product_id,),
    ).fetchall()
    sensors = [
        {
            "type": sensor["type_key"],
            "name": field_map(sensor_tr, sensor["type_key"], "name"),
            "range": {"min": sensor["range_min"], "max": sensor["range_max"]},
            "unit": sensor["unit"],
            "accuracy": sensor["accuracy"],
            "resolution": sensor["resolution"],
        }
        for sensor in sensor_rows
    ]

    asset_rows = conn.execute(
        """
        SELECT id, type, path, mime
        FROM assets
        WHERE product_id = ?
        ORDER BY sort_order, id
        """,
        (product_id,),
    ).fetchall()
    assets = []
    for asset in asset_rows:
        item = {
            "type": asset["type"],
            "path": asset["path"],
            "mime": asset["mime"],
            "title": field_map(asset_tr, asset["id"], "title"),
            "available": media_exists(asset["path"]),
        }
        assets.append(item)

    document_rows = conn.execute(
        """
        SELECT id, type, path, lang, version, issued_on
        FROM documents
        WHERE product_id = ?
        ORDER BY sort_order, id
        """,
        (product_id,),
    ).fetchall()
    documents = [
        {
            "type": document["type"],
            "title": field_map(document_tr, document["id"], "title"),
            "path": document["path"],
            "lang": document["lang"],
            "version": document["version"],
            "issued_on": document["issued_on"],
            "available": media_exists(document["path"]),
        }
        for document in document_rows
    ]

    faq_rows = conn.execute(
        """
        SELECT f.id AS faq_id, f.slug
        FROM faq_products AS fp
        JOIN faqs AS f ON f.id = fp.faq_id
        WHERE fp.product_id = ?
        ORDER BY fp.sort_order, f.sort_order, f.slug
        """,
        (product_id,),
    ).fetchall()
    faqs = [
        {
            "slug": faq["slug"],
            "question": field_map(faq_tr, faq["faq_id"], "question"),
            "answer": field_map(faq_tr, faq["faq_id"], "answer"),
        }
        for faq in faq_rows
    ]

    relation_rows = conn.execute(
        """
        SELECT r.relation, p.id AS related_id, p.slug, p.status
        FROM product_relations AS r
        JOIN products AS p ON p.id = r.related_product_id
        WHERE r.product_id = ?
        ORDER BY r.sort_order, p.sort_order, p.slug
        """,
        (product_id,),
    ).fetchall()
    related_products = [
        {
            "slug": relation["slug"],
            "relation": relation["relation"],
            "name": field_map(product_tr, relation["related_id"], "name"),
            "status": relation["status"],
        }
        for relation in relation_rows
    ]

    category = None
    if row["category_id"]:
        category = {
            "slug": row["category_slug"],
            "name": field_map(category_tr, row["category_id"], "name"),
        }

    name = field_map(product_tr, product_id, "name")
    if not name.get(DEFAULT_LOCALE):
        raise ValueError(f"产品 {row['slug']} 缺少 {DEFAULT_LOCALE} 品名")

    return {
        "schema_version": SCHEMA_VERSION,
        "default_locale": DEFAULT_LOCALE,
        "slug": row["slug"],
        "model": row["model"],
        "model_scheme": row["model_scheme"],
        "model_parts": (
            {
                "code": row["model_code"],
                "version": row["model_version"],
                "comm": row["comm_code"],
            }
            if row["model_scheme"] == "standard"
            else None
        ),
        "sku": row["sku"],
        "status": row["status"],
        "category": category,
        "name": name,
        "summary": field_map(product_tr, product_id, "summary"),
        "description": field_map(product_tr, product_id, "description"),
        "released_on": row["released_on"],
        "discontinued_on": row["discontinued_on"],
        "specs": specs,
        "sensors": sensors,
        "assets": assets,
        "documents": documents,
        "faqs": faqs,
        "related_products": related_products,
    }


def build_faqs(conn: sqlite3.Connection, product_tr: dict, faq_tr: dict) -> dict:
    rows = conn.execute(
        """
        SELECT f.id AS faq_id, f.slug,
               p.id AS product_id, p.slug AS product_slug
        FROM faqs AS f
        LEFT JOIN faq_products AS fp ON fp.faq_id = f.id
        LEFT JOIN products AS p ON p.id = fp.product_id
        ORDER BY f.sort_order, f.slug, fp.sort_order, p.sort_order
        """
    ).fetchall()

    grouped = {}
    for row in rows:
        faq = grouped.setdefault(
            row["slug"],
            {
                "slug": row["slug"],
                "question": field_map(faq_tr, row["faq_id"], "question"),
                "answer": field_map(faq_tr, row["faq_id"], "answer"),
                "products": [],
            },
        )
        if row["product_slug"]:
            faq["products"].append(
                {
                    "slug": row["product_slug"],
                    "name": field_map(product_tr, row["product_id"], "name"),
                }
            )

    return {
        "schema_version": SCHEMA_VERSION,
        "default_locale": DEFAULT_LOCALE,
        "faqs": list(grouped.values()),
    }


def write_json(path: Path, data: dict) -> str:
    """写入 JSON；内容相同则不落盘。返回 created / updated / unchanged。"""
    text = json.dumps(data, ensure_ascii=False, indent=2) + "\n"
    if path.exists():
        if path.read_text(encoding="utf-8") == text:
            return "unchanged"
        path.write_text(text, encoding="utf-8")
        return "updated"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")
    return "created"


def media_exists(path_str: str) -> bool:
    path = Path(path_str)
    return (path if path.is_absolute() else REPO_ROOT / path).exists()


def main() -> int:
    parser = argparse.ArgumentParser(description="从 SQLite 生成 QingCatalog 公开 JSON。")
    parser.add_argument("--db", type=Path, default=DEFAULT_DB,
                        help=f"SQLite 数据库路径（默认 {DEFAULT_DB}）")
    parser.add_argument("--out", type=Path, default=DEFAULT_OUT,
                        help=f"输出目录（默认 {DEFAULT_OUT}）")
    args = parser.parse_args()

    db_path = args.db.resolve()
    out_dir = args.out.resolve()
    if not db_path.is_file():
        print(f"错误：找不到数据库 {db_path}，请先运行 scripts/init_db.py", file=sys.stderr)
        return 1

    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA query_only = ON")
    try:
        locale_rows = conn.execute(
            """
            SELECT code, name, fallback
            FROM locales
            WHERE is_active = 1
            ORDER BY sort_order, code
            """
        ).fetchall()
        locales = [
            {"code": row["code"], "name": row["name"], "fallback": row["fallback"]}
            for row in locale_rows
        ]
        if DEFAULT_LOCALE not in {locale["code"] for locale in locales}:
            raise ValueError(f"locales 中缺少源语言 {DEFAULT_LOCALE}")

        product_tr = load_translations(
            conn, "product_translations", "product_id",
            ("name", "summary", "description"),
        )
        category_tr = load_translations(
            conn, "category_translations", "category_id", ("name",)
        )
        spec_tr = load_translations(
            conn, "spec_definition_translations", "spec_definition_id", ("name",)
        )
        sensor_tr = load_translations(
            conn, "sensor_type_translations", "sensor_type_key", ("name",)
        )
        asset_tr = load_translations(
            conn, "asset_translations", "asset_id", ("title",)
        )
        document_tr = load_translations(
            conn, "document_translations", "document_id", ("title",)
        )
        faq_tr = load_translations(
            conn, "faq_translations", "faq_id", ("question", "answer")
        )

        category_rows = conn.execute(
            "SELECT id, slug FROM categories ORDER BY sort_order, slug"
        ).fetchall()
        product_rows = conn.execute(
            """
            SELECT p.id, p.slug, p.sku, p.category_id, p.status,
                   p.released_on, p.discontinued_on,
                   m.model, m.scheme AS model_scheme, m.code AS model_code,
                   m.version AS model_version, m.comm_code,
                   c.slug AS category_slug
            FROM products AS p
            JOIN product_models AS m ON m.id = p.model_id
            LEFT JOIN categories AS c ON c.id = p.category_id
            ORDER BY p.sort_order, p.slug
            """
        ).fetchall()
        products = [
            build_product(
                conn, row, product_tr, category_tr, spec_tr,
                sensor_tr, asset_tr, document_tr, faq_tr,
            )
            for row in product_rows
        ]
        faqs_doc = build_faqs(conn, product_tr, faq_tr)
        faq_count = conn.execute("SELECT COUNT(*) FROM faqs").fetchone()[0]
    except ValueError as error:
        print(f"错误：{error}", file=sys.stderr)
        return 1
    finally:
        conn.close()

    stats = {"created": 0, "updated": 0, "unchanged": 0}
    products_dir = out_dir / "products"
    for product in products:
        state = write_json(products_dir / f"{product['slug']}.json", product)
        stats[state] += 1

    summaries = []
    for product in products:
        cover = next(
            (
                asset["path"]
                for asset in product["assets"]
                if asset["type"] == "image" and asset["available"]
            ),
            None,
        )
        summaries.append(
            {
                "slug": product["slug"],
                "model": product["model"],
                "model_scheme": product["model_scheme"],
                "model_parts": product["model_parts"],
                "sku": product["sku"],
                "status": product["status"],
                "category": product["category"],
                "name": product["name"],
                "summary": product["summary"],
                "cover": cover,
                "sensors": [
                    {"type": sensor["type"], "name": sensor["name"]}
                    for sensor in product["sensors"]
                ],
                "json": f"products/{product['slug']}.json",
                "released_on": product["released_on"],
                "discontinued_on": product["discontinued_on"],
            }
        )

    index_doc = {
        "schema_version": SCHEMA_VERSION,
        "default_locale": DEFAULT_LOCALE,
        "locales": locales,
        "generated_at": datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z"),
        "counts": {
            "products": len(products),
            "categories": len(category_rows),
            "faqs": faq_count,
        },
        "categories": [
            {
                "slug": category["slug"],
                "name": field_map(category_tr, category["id"], "name"),
            }
            for category in category_rows
        ],
        "products": summaries,
    }

    index_state = write_json(out_dir / "index.json", index_doc)
    faqs_state = write_json(out_dir / "faqs.json", faqs_doc)

    expected = {f"{product['slug']}.json" for product in products}
    pruned = 0
    if products_dir.is_dir():
        for existing in sorted(products_dir.glob("*.json")):
            if existing.name not in expected:
                existing.unlink()
                pruned += 1

    media_paths = [
        asset["path"] for product in products for asset in product["assets"]
    ] + [
        document["path"] for product in products for document in product["documents"]
    ]
    missing = sorted({path for path in media_paths if not media_exists(path)})

    print(f"输出目录：{out_dir}")
    print(f"产品文件：新建 {stats['created']} / 更新 {stats['updated']} / 未变 {stats['unchanged']}")
    print(f"index.json：{index_state}，faqs.json：{faqs_state}（FAQ {faq_count} 条）")
    if pruned:
        print(f"已清理 {pruned} 个数据库中不存在的产品文件")
    for path in missing:
        print(f"警告：引用文件不存在 {path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
