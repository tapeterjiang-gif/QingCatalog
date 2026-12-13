#!/usr/bin/env python3
"""从 SQLite 生成公开 JSON：dist/index.json、dist/model-overview.json、dist/products/<slug>.json、dist/faqs.json。

同时生成 dist/catalog-data.js，供直接双击打开（file://）时兜底加载数据。
展示文本按 locale 输出为对象，如 {"zh-Hans": "...", "en": "..."}；
产品详情文件不含时间戳，内容未变化时不重写，便于 CDN 增量同步。
"""

import argparse
import json
import sqlite3
import sys
from datetime import datetime, timezone
from pathlib import Path

from model_rules import code_name, model_parts, parse_model

SCHEMA_VERSION = 11
CATALOG_CODE_ORDER = (
    "SNOW", "DANY", "ROBB", "GOOS", "PHEA",
    "MAGP", "FROG", "DOVE", "GECK", "SWIF", "SPAR",
    "HODO", "PARR",
)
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
    spec_tr: dict,
    sensor_tr: dict,
    asset_tr: dict,
    document_tr: dict,
    compliance_tr: dict,
    faq_tr: dict,
    faq_category_tr: dict,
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
        SELECT s.model_id, s.type_key, s.range_min, s.range_max,
               t.unit, s.accuracy
        FROM sensors AS s
        JOIN sensor_types AS t ON t.key = s.type_key
        WHERE s.product_id = ?
        ORDER BY CASE s.type_key
                     WHEN 'temperature' THEN 10
                     WHEN 'humidity' THEN 20
                     WHEN 'co2' THEN 30
                     WHEN 'pm25' THEN 40
                     WHEN 'pm10' THEN 50
                     WHEN 'formaldehyde' THEN 60
                     WHEN 'etvoc' THEN 70
                     WHEN 'noise' THEN 80
                     WHEN 'light' THEN 90
                     ELSE 999
                 END,
                 s.type_key
        """,
        (product_id,),
    ).fetchall()

    def sensor_item(sensor):
        return {
            "type": sensor["type_key"],
            "name": field_map(sensor_tr, sensor["type_key"], "name"),
            "range": {"min": sensor["range_min"], "max": sensor["range_max"]},
            "unit": sensor["unit"],
            "accuracy": sensor["accuracy"],
        }

    sensors = [sensor_item(sensor) for sensor in sensor_rows if sensor["model_id"] is None]
    model_sensors = {}
    for sensor in sensor_rows:
        if sensor["model_id"] is not None:
            model_sensors.setdefault(sensor["model_id"], []).append(sensor_item(sensor))

    asset_rows = conn.execute(
        """
        SELECT id, model_id, type, path, mime
        FROM assets
        WHERE product_id = ?
        ORDER BY sort_order, id
        """,
        (product_id,),
    ).fetchall()

    def asset_item(asset):
        return {
            "type": asset["type"],
            "path": asset["path"],
            "mime": asset["mime"],
            "title": field_map(asset_tr, asset["id"], "title"),
            "available": media_exists(asset["path"]),
        }

    assets = [asset_item(asset) for asset in asset_rows if asset["model_id"] is None]
    model_assets = {}
    for asset in asset_rows:
        if asset["model_id"] is not None:
            model_assets.setdefault(asset["model_id"], []).append(asset_item(asset))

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

    compliance_rows = conn.execute(
        """
        SELECT id, parent_id, category, market, issuer, reference_no,
               issued_on, valid_until, path, mime
        FROM compliance_records
        WHERE product_id = ?
        ORDER BY CASE category
                     WHEN 'certification' THEN 10
                     WHEN 'calibration' THEN 20
                     WHEN 'transport' THEN 30
                     ELSE 99
                 END,
                 CASE market
                     WHEN 'CN' THEN 10
                     WHEN 'EU' THEN 20
                     WHEN 'NA' THEN 30
                     WHEN 'JP' THEN 40
                     WHEN 'KR' THEN 50
                     WHEN 'GLOBAL' THEN 60
                     ELSE 99
                 END,
                 COALESCE(parent_id, id),
                 parent_id IS NOT NULL,
                 sort_order, id
        """,
        (product_id,),
    ).fetchall()

    def compliance_item(record):
        return {
            "id": record["id"],
            "category": record["category"],
            "market": record["market"],
            "issuer": record["issuer"],
            "reference_no": record["reference_no"],
            "issued_on": record["issued_on"],
            "valid_until": record["valid_until"],
            "title": field_map(compliance_tr, record["id"], "title"),
            "note": field_map(compliance_tr, record["id"], "note"),
            "path": record["path"],
            "mime": record["mime"],
            "available": media_exists(record["path"]),
        }

    compliance = []
    compliance_index = {}
    for record in compliance_rows:
        item = compliance_item(record)
        if record["parent_id"] is None:
            item["attachments"] = []
            compliance.append(item)
            compliance_index[record["id"]] = item
        elif record["parent_id"] in compliance_index:
            compliance_index[record["parent_id"]]["attachments"].append(item)

    faq_rows = conn.execute(
        """
        SELECT f.id AS faq_id, f.slug, f.category_key
        FROM faq_products AS fp
        JOIN faqs AS f ON f.id = fp.faq_id
        LEFT JOIN faq_categories AS c ON c.key = f.category_key
        WHERE fp.product_id = ?
        ORDER BY COALESCE(c.sort_order, 9999), fp.sort_order, f.sort_order, f.slug
        """,
        (product_id,),
    ).fetchall()
    faqs = []
    for faq in faq_rows:
        item = {
            "slug": faq["slug"],
            "question": field_map(faq_tr, faq["faq_id"], "question"),
            "answer": field_map(faq_tr, faq["faq_id"], "answer"),
        }
        if faq["category_key"]:
            item["category"] = faq["category_key"]
            item["category_name"] = field_map(
                faq_category_tr, faq["category_key"], "name"
            )
        faqs.append(item)

    name = field_map(product_tr, product_id, "name")
    if not name.get(DEFAULT_LOCALE):
        raise ValueError(f"产品 {row['slug']} 缺少 {DEFAULT_LOCALE} 品名")

    additional_model_rows = conn.execute(
        """
        SELECT m.id, m.model, l.has_sensors
        FROM product_model_links AS l
        JOIN product_models AS m ON m.id = l.model_id
        WHERE l.product_id = ?
        ORDER BY l.sort_order, m.id
        """,
        (product_id,),
    ).fetchall()
    product_models = [
        {"id": row["model_id"], "model": row["model"], "has_sensors": 1},
        *[
            {
                "id": model["id"],
                "model": model["model"],
                "has_sensors": model["has_sensors"],
            }
            for model in additional_model_rows
        ],
    ]

    sensor_override_map = {}
    for model in product_models:
        specific = model_sensors.get(model["id"], [])
        if not model["has_sensors"]:
            sensor_override_map[model["model"]] = []
        elif specific:
            merged = {item["type"]: item for item in sensors}
            merged.update({item["type"]: item for item in specific})
            sensor_override_map[model["model"]] = list(merged.values())

    asset_override_map = {}
    for model in product_models:
        specific = model_assets.get(model["id"], [])
        if specific:
            merged = {item["path"]: item for item in assets}
            merged.update({item["path"]: item for item in specific})
            asset_override_map[model["model"]] = list(merged.values())
    override_rows = conn.execute(
        f"""
        SELECT model_id, spec_key, value
        FROM product_model_specs
        WHERE model_id IN ({",".join("?" * len(product_models))})
        """,
        [model["id"] for model in product_models],
    ).fetchall()
    spec_overrides = {
        (override["model_id"], override["spec_key"]): override["value"]
        for override in override_rows
    }
    for item in specs:
        overrides = [
            (model["model"], spec_overrides.get((model["id"], item["key"])))
            for model in product_models
        ]
        if any(value is not None for _, value in overrides):
            item["model_values"] = [
                {"model": model, "value": value if value is not None else item["value"]}
                for model, value in overrides
            ]

    result = {
        "schema_version": SCHEMA_VERSION,
        "default_locale": DEFAULT_LOCALE,
        "slug": row["slug"],
        "model": row["model"],
        "models": [model["model"] for model in product_models],
        "model_parts": model_parts(row["model"]),
        "status": row["status"],
        "name": name,
        "summary": field_map(product_tr, product_id, "summary"),
        "description": field_map(product_tr, product_id, "description"),
        "released_on": row["released_on"],
        "discontinued_on": row["discontinued_on"],
        "specs": specs,
        "sensors": sensors,
        "assets": assets,
        "documents": documents,
        "compliance": compliance,
        "faqs": faqs,
    }
    model_customizations = {}
    for model in result["models"]:
        parts = model_parts(model)
        if parts and "custom" in parts:
            model_customizations[model] = parts["custom"]
    if model_customizations:
        result["model_customizations"] = model_customizations
    if sensor_override_map:
        result["model_sensors"] = sensor_override_map
    if asset_override_map:
        result["model_assets"] = asset_override_map
    return result


def build_faqs(
    conn: sqlite3.Connection,
    product_tr: dict,
    faq_tr: dict,
    faq_category_tr: dict,
) -> dict:
    rows = conn.execute(
        """
        SELECT f.id AS faq_id, f.slug, f.category_key,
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
        if row["category_key"]:
            faq["category"] = row["category_key"]
            faq["category_name"] = field_map(
                faq_category_tr, row["category_key"], "name"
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


def write_text(path: Path, text: str) -> str:
    """写入文本；内容相同则不落盘。返回 created / updated / unchanged。"""
    if path.exists():
        if path.read_text(encoding="utf-8") == text:
            return "unchanged"
        path.write_text(text, encoding="utf-8")
        return "updated"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")
    return "created"


def write_json(path: Path, data: dict) -> str:
    """写入 JSON；内容相同则不落盘。返回 created / updated / unchanged。"""
    text = json.dumps(data, ensure_ascii=False, indent=2) + "\n"
    return write_text(path, text)


def overview_product(summary: dict, product: dict) -> dict:
    """在导出时解析型号并取出总览需要的规格，避免浏览器逐个加载详情。"""
    specs = {item["key"]: item for item in product["specs"]}

    def value(key, model):
        spec = specs.get(key, {})
        return next((item["value"] for item in spec.get("model_values", [])
                     if item["model"] == model), spec.get("value", ""))

    rows = []
    for model in product["models"]:
        parts = parse_model(model) or {}
        rows.append({
            "model": model,
            "comm": parts.get("comm"),
            "colorCode": parts.get("color"),
            "custom": product.get("model_customizations", {}).get(model) or parts.get("custom"),
            "connection": value("connection", model),
            "color": value("color", model),
            "customization": value("customization", model),
            "platforms": value("platforms", model),
        })
    return {
        "family": summary["code_name"] or summary["code"] or product["model"],
        "version": summary["version"],
        "lite": (summary["model_parts"] or {}).get("custom") == "L",
        "cover": summary["cover"],
        "slug": product["slug"],
        "name": product["name"],
        "status": product["status"],
        "models": rows,
    }


def write_data_bundle(
    path: Path, index_doc: dict, faqs_doc: dict, overview: dict, products: list[dict]
) -> str:
    """写入 file:// 兜底数据包，按 JSON 相对路径索引。"""
    payload = {"index.json": index_doc, "faqs.json": faqs_doc, "model-overview.json": overview}
    for product in products:
        payload[f"products/{product['slug']}.json"] = product
    data = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
    # 防止文本中出现 </script> 提前结束脚本块。
    data = data.replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026")
    return write_text(path, f"window.QINGCATALOG_DATA = {data};\n")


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
        compliance_tr = load_translations(
            conn, "compliance_record_translations", "record_id", ("title", "note")
        )
        faq_tr = load_translations(
            conn, "faq_translations", "faq_id", ("question", "answer")
        )
        faq_category_tr = load_translations(
            conn, "faq_category_translations", "category_key", ("name",)
        )

        product_rows = conn.execute(
            """
            SELECT p.id, p.slug, p.status,
                   p.released_on, p.discontinued_on, p.model_id,
                   m.model
            FROM products AS p
            JOIN product_models AS m ON m.id = p.model_id
            ORDER BY p.sort_order, p.slug
            """
        ).fetchall()
        products = [
            build_product(
                conn, row, product_tr, spec_tr,
                sensor_tr, asset_tr, document_tr, compliance_tr, faq_tr,
                faq_category_tr,
            )
            for row in product_rows
        ]
        faqs_doc = build_faqs(conn, product_tr, faq_tr, faq_category_tr)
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

    grouped = {}
    for product in products:
        parts = product["model_parts"]
        key = (parts["code"], parts["version"], parts.get("function", "A"), parts.get("custom", "A")) if parts else ("model", product["model"])
        grouped.setdefault(key, []).append(product)

    def group_sort_key(variants):
        product = variants[0]
        parts = product["model_parts"]
        if not parts:
            return (len(CATALOG_CODE_ORDER), "", 0, product["model"])
        code = parts["code"]
        rank = (
            CATALOG_CODE_ORDER.index(code)
            if code in CATALOG_CODE_ORDER
            else len(CATALOG_CODE_ORDER)
        )
        return (rank, code, -parts["version"], parts.get("function", "A"), product["model"])

    summaries = []
    overview = {"schema_version": SCHEMA_VERSION, "products": []}
    for variants in sorted(grouped.values(), key=group_sort_key):
        product = next((item for item in variants if item["status"] == "active"), variants[0])
        cover_assets = product["assets"]
        if not any(
            asset["type"] == "image" and asset["available"] for asset in cover_assets
        ):
            cover_assets = (product.get("model_assets") or {}).get(product["model"], [])
        cover = next(
            (
                asset["path"]
                for asset in cover_assets
                if asset["type"] == "image" and asset["available"]
            ),
            None,
        )
        summary_sensors = {}
        for sensor in product["sensors"]:
            summary_sensors.setdefault(sensor["type"], sensor)
        for model_sensors in (product.get("model_sensors") or {}).values():
            for sensor in model_sensors:
                summary_sensors.setdefault(sensor["type"], sensor)
        statuses = {item["status"] for item in variants}
        status = (
            "active" if "active" in statuses
            else "upcoming" if "upcoming" in statuses
            else "discontinued"
        )
        parts = product["model_parts"]
        code = parts["code"] if parts else None
        summaries.append(
            {
                "slug": product["slug"],
                "code": code,
                "code_name": code_name(code, parts.get("function", "A")) if parts else None,
                "version": parts["version"] if parts else None,
                "model": product["model"],
                "model_parts": parts,
                "status": status,
                "name": product["name"],
                "summary": product["summary"],
                "cover": cover,
                "sensors": [
                    {"type": sensor["type"], "name": sensor["name"]}
                    for sensor in summary_sensors.values()
                ],
                "json": f"products/{product['slug']}.json",
                "released_on": product["released_on"],
                "discontinued_on": product["discontinued_on"],
                "variants": [
                    {"slug": item["slug"], "model": item["model"], "status": item["status"]}
                    for item in variants
                ],
            }
        )

        overview["products"].extend(overview_product(summaries[-1], item) for item in variants)

    index_doc = {
        "schema_version": SCHEMA_VERSION,
        "default_locale": DEFAULT_LOCALE,
        "locales": locales,
        "generated_at": datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z"),
        "counts": {
            "products": len(summaries),
            "faqs": faq_count,
        },
        "products": summaries,
    }

    index_state = write_json(out_dir / "index.json", index_doc)
    faqs_state = write_json(out_dir / "faqs.json", faqs_doc)
    overview_state = write_json(out_dir / "model-overview.json", overview)
    bundle_state = write_data_bundle(
        out_dir / "catalog-data.js", index_doc, faqs_doc, overview, products
    )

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
    ] + [
        record["path"]
        for product in products
        for item in product["compliance"]
        for record in [item, *item["attachments"]]
    ]
    missing = sorted({path for path in media_paths if not media_exists(path)})

    print(f"输出目录：{out_dir}")
    print(f"产品文件：新建 {stats['created']} / 更新 {stats['updated']} / 未变 {stats['unchanged']}")
    print(f"index.json：{index_state}，faqs.json：{faqs_state}（FAQ {faq_count} 条）")
    print(f"model-overview.json：{overview_state}，catalog-data.js：{bundle_state}")
    if pruned:
        print(f"已清理 {pruned} 个数据库中不存在的产品文件")
    for path in missing:
        print(f"警告：引用文件不存在 {path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
