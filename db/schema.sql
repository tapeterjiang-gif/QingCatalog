-- QingCatalog V1 数据库结构
-- 约定：
--   1. 展示文本按实体存放在 translation 表中，使用 BCP 47 语言代码；
--      zh-Hans 为源语言，其他语言缺失时由前端按 locales.fallback 回退。
--   2. slug 为跨系统稳定标识，决定 JSON 文件名与 URL，发布后不要修改。
--   3. key / group_key / type_key 为稳定机器标识，可被前端直接使用。
--   4. 停售产品不删除，将 status 置为 'discontinued' 并保留全部关联资料。
--   5. 型号与 SKU 使用同一字符串，格式 QP-<代号>-<版本>-<功能><通信><定制>[<颜色>]，颜色可省略；
--      代号、功能、通信、颜色、定制代码的映射维护在 scripts/model_rules.py，不入库。
--   6. 型号、SKU、规格数值、单位、状态代码不翻译。

PRAGMA foreign_keys = ON;

-- 语言注册表：code 使用 BCP 47，fallback 指向回退语言
CREATE TABLE IF NOT EXISTS locales (
    code        TEXT    PRIMARY KEY,
    name        TEXT    NOT NULL,               -- 本地名称，如 简体中文 / English
    fallback    TEXT    REFERENCES locales(code),
    is_active   INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1)),
    sort_order  INTEGER NOT NULL DEFAULT 0,
    CHECK (fallback IS NULL OR fallback <> code)
);

-- 产品型号主表：model 即完整型号，同时作为 SKU；代号与版本在代码中解析
CREATE TABLE IF NOT EXISTS product_models (
    id          INTEGER PRIMARY KEY,
    model       TEXT    NOT NULL UNIQUE
                CHECK (length(trim(model)) > 0 AND model = upper(model)),
    note        TEXT
);

-- 产品
CREATE TABLE IF NOT EXISTS products (
    id               INTEGER PRIMARY KEY,
    slug             TEXT    NOT NULL UNIQUE,
    model_id         INTEGER NOT NULL REFERENCES product_models(id),
    status           TEXT    NOT NULL DEFAULT 'active'
                     CHECK (status IN ('active', 'discontinued', 'upcoming')),
    released_on      TEXT,                      -- ISO 日期 YYYY-MM-DD
    discontinued_on  TEXT,
    sort_order       INTEGER NOT NULL DEFAULT 0,
    CHECK (discontinued_on IS NULL OR released_on IS NULL OR discontinued_on >= released_on)
);

-- 产品附加型号：同一产品可关联多个型号，products.model_id 为主型号
CREATE TABLE IF NOT EXISTS product_model_links (
    product_id  INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    model_id    INTEGER NOT NULL REFERENCES product_models(id),
    sort_order  INTEGER NOT NULL DEFAULT 0,
    has_sensors INTEGER NOT NULL DEFAULT 1 CHECK (has_sensors IN (0, 1)),
    PRIMARY KEY (product_id, model_id)
);

-- 型号级规格覆盖：同一产品下不同型号存在差异时，按型号覆盖产品规格值
CREATE TABLE IF NOT EXISTS product_model_specs (
    model_id    INTEGER NOT NULL REFERENCES product_models(id) ON DELETE CASCADE,
    spec_key    TEXT    NOT NULL REFERENCES spec_definitions(key) ON UPDATE CASCADE,
    value       TEXT    NOT NULL,
    PRIMARY KEY (model_id, spec_key)
);

CREATE TABLE IF NOT EXISTS product_translations (
    product_id  INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    locale      TEXT    NOT NULL REFERENCES locales(code),
    name        TEXT    NOT NULL CHECK (length(trim(name)) > 0),
    summary     TEXT,
    description TEXT,
    PRIMARY KEY (product_id, locale)
);

-- 规格字段字典：统一字段名、单位与数据类型
CREATE TABLE IF NOT EXISTS spec_definitions (
    id          INTEGER PRIMARY KEY,
    key         TEXT    NOT NULL UNIQUE,        -- 如 dimensions / weight
    group_key   TEXT    NOT NULL,               -- 如 general / power / connectivity
    unit        TEXT,                           -- 无统一单位时为 NULL
    data_type   TEXT    NOT NULL DEFAULT 'text'
                CHECK (data_type IN ('text', 'number', 'boolean')),
    sort_order  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS spec_definition_translations (
    spec_definition_id INTEGER NOT NULL REFERENCES spec_definitions(id) ON DELETE CASCADE,
    locale             TEXT    NOT NULL REFERENCES locales(code),
    name               TEXT    NOT NULL CHECK (length(trim(name)) > 0),
    PRIMARY KEY (spec_definition_id, locale)
);

-- 产品规格值：每个产品每个规格字段最多一条
CREATE TABLE IF NOT EXISTS product_specs (
    product_id  INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    spec_key    TEXT    NOT NULL REFERENCES spec_definitions(key) ON UPDATE CASCADE,
    value       TEXT    NOT NULL,
    note        TEXT,
    PRIMARY KEY (product_id, spec_key)
);

-- 传感器类型字典：名称与默认单位由类型统一维护，避免每个产品重复
CREATE TABLE IF NOT EXISTS sensor_types (
    key         TEXT    PRIMARY KEY,               -- 如 pm25 / pm10 / co2 / temperature / humidity
    unit        TEXT                               -- 该类传感器的默认单位
);

CREATE TABLE IF NOT EXISTS sensor_type_translations (
    sensor_type_key TEXT    NOT NULL REFERENCES sensor_types(key) ON DELETE CASCADE,
    locale          TEXT    NOT NULL REFERENCES locales(code),
    name            TEXT    NOT NULL CHECK (length(trim(name)) > 0),
    PRIMARY KEY (sensor_type_key, locale)
);

-- 传感器参数：model_id 为空表示适用于全部型号
CREATE TABLE IF NOT EXISTS sensors (
    product_id  INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    model_id    INTEGER REFERENCES product_models(id) ON DELETE CASCADE,
    type_key    TEXT    NOT NULL REFERENCES sensor_types(key),
    range_min   REAL,
    range_max   REAL,
    accuracy    TEXT,                           -- 如 ±0.3 °C
    sort_order  INTEGER NOT NULL DEFAULT 0,
    CHECK (range_min IS NULL OR range_max IS NULL OR range_min <= range_max)
);

CREATE UNIQUE INDEX IF NOT EXISTS ux_sensors_common
    ON sensors(product_id, type_key) WHERE model_id IS NULL;
CREATE UNIQUE INDEX IF NOT EXISTS ux_sensors_model
    ON sensors(product_id, model_id, type_key) WHERE model_id IS NOT NULL;

-- 产品素材：图片 / 视频 / 3D 模型
CREATE TABLE IF NOT EXISTS assets (
    id          INTEGER PRIMARY KEY,
    product_id  INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    model_id    INTEGER REFERENCES product_models(id) ON DELETE CASCADE,
    type        TEXT    NOT NULL CHECK (type IN ('image', 'video', 'model_3d')),
    path        TEXT    NOT NULL,               -- 相对仓库根目录，如 media/images/.../front.webp
    mime        TEXT,
    sort_order  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS asset_translations (
    asset_id  INTEGER NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
    locale    TEXT    NOT NULL REFERENCES locales(code),
    title     TEXT    NOT NULL CHECK (length(trim(title)) > 0),
    PRIMARY KEY (asset_id, locale)
);

-- 产品文档：说明书 / 数据表 / 认证文件
CREATE TABLE IF NOT EXISTS documents (
    id          INTEGER PRIMARY KEY,
    product_id  INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    type        TEXT    NOT NULL CHECK (type IN ('manual', 'datasheet', 'certification')),
    path        TEXT    NOT NULL,
    lang        TEXT    REFERENCES locales(code),  -- NULL 表示双语或不区分语种
    version     TEXT,
    issued_on   TEXT,
    sort_order  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS document_translations (
    document_id INTEGER NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
    locale      TEXT    NOT NULL REFERENCES locales(code),
    title       TEXT    NOT NULL CHECK (length(trim(title)) > 0),
    PRIMARY KEY (document_id, locale)
);

-- 认证与合规记录：市场准入 / 校准 / 运输报告；parent_id 指向主证书，用于挂测试报告与照片附件
CREATE TABLE IF NOT EXISTS compliance_records (
    id           INTEGER PRIMARY KEY,
    product_id   INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    parent_id    INTEGER REFERENCES compliance_records(id) ON DELETE CASCADE,
    category     TEXT    NOT NULL CHECK (category IN ('certification', 'calibration', 'transport')),
    market       TEXT    CHECK (market IN ('CN', 'EU', 'NA', 'JP', 'KR', 'GLOBAL')),
    issuer       TEXT    NOT NULL,
    reference_no TEXT,
    issued_on    TEXT,
    valid_until  TEXT,
    path         TEXT    NOT NULL,
    mime         TEXT,
    sort_order   INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_compliance_product
    ON compliance_records(product_id, category, market, sort_order);

CREATE TABLE IF NOT EXISTS compliance_record_translations (
    record_id INTEGER NOT NULL REFERENCES compliance_records(id) ON DELETE CASCADE,
    locale    TEXT    NOT NULL REFERENCES locales(code),
    title     TEXT    NOT NULL CHECK (length(trim(title)) > 0),
    note      TEXT,
    PRIMARY KEY (record_id, locale)
);

-- FAQ：可关联多个产品，按分类归组
CREATE TABLE IF NOT EXISTS faq_categories (
    key         TEXT    PRIMARY KEY,
    sort_order  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS faq_category_translations (
    category_key TEXT    NOT NULL REFERENCES faq_categories(key) ON DELETE CASCADE,
    locale       TEXT    NOT NULL REFERENCES locales(code),
    name         TEXT    NOT NULL CHECK (length(trim(name)) > 0),
    PRIMARY KEY (category_key, locale)
);

CREATE TABLE IF NOT EXISTS faqs (
    id           INTEGER PRIMARY KEY,
    slug         TEXT    NOT NULL UNIQUE,
    category_key TEXT    REFERENCES faq_categories(key),
    sort_order   INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS faq_translations (
    faq_id   INTEGER NOT NULL REFERENCES faqs(id) ON DELETE CASCADE,
    locale   TEXT    NOT NULL REFERENCES locales(code),
    question TEXT    NOT NULL CHECK (length(trim(question)) > 0),
    answer   TEXT    NOT NULL CHECK (length(trim(answer)) > 0),
    PRIMARY KEY (faq_id, locale)
);

CREATE TABLE IF NOT EXISTS faq_products (
    faq_id      INTEGER NOT NULL REFERENCES faqs(id) ON DELETE CASCADE,
    product_id  INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    sort_order  INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (faq_id, product_id)
);

CREATE INDEX IF NOT EXISTS idx_products_model ON products(model_id);
CREATE INDEX IF NOT EXISTS idx_products_status ON products(status);
CREATE INDEX IF NOT EXISTS idx_model_links_model ON product_model_links(model_id);
CREATE INDEX IF NOT EXISTS idx_model_specs_key ON product_model_specs(spec_key);
CREATE INDEX IF NOT EXISTS idx_product_specs_key ON product_specs(spec_key);
CREATE INDEX IF NOT EXISTS idx_sensors_type ON sensors(type_key);
CREATE INDEX IF NOT EXISTS idx_assets_product ON assets(product_id);
CREATE UNIQUE INDEX IF NOT EXISTS ux_assets_product_path ON assets(product_id, path);
CREATE INDEX IF NOT EXISTS idx_documents_product ON documents(product_id);
CREATE INDEX IF NOT EXISTS idx_faq_products_product ON faq_products(product_id);
