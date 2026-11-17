-- QingCatalog V1 数据库结构
-- 约定：
--   1. 展示文本按实体存放在 translation 表中，使用 BCP 47 语言代码；
--      zh-Hans 为源语言，其他语言缺失时由前端按 locales.fallback 回退。
--   2. slug 为跨系统稳定标识，决定 JSON 文件名与 URL，发布后不要修改。
--   3. key / group_key / type_key 为稳定机器标识，可被前端直接使用。
--   4. 停售产品不删除，将 status 置为 'discontinued' 并保留全部关联资料。
--   5. 型号规则（新）：QP-<代号>-<两位版本>-<通信>；完整 SKU 追加 -<颜色>。
--      主表 product_models 用 scheme = 'standard' / 'legacy' 区分；
--      旧产品整串保留型号，不参与新规则校验。
--   6. 型号、SKU、规格数值、单位、状态代码不翻译。

PRAGMA foreign_keys = ON;

-- 语言注册表：code 使用 BCP 47，fallback 指向回退语言
CREATE TABLE IF NOT EXISTS locales (
    code        TEXT    PRIMARY KEY,
    name        TEXT    NOT NULL,               -- 本地名称，如 日本語 / Deutsch
    fallback    TEXT    REFERENCES locales(code),
    is_active   INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1)),
    sort_order  INTEGER NOT NULL DEFAULT 0,
    CHECK (fallback IS NULL OR fallback <> code)
);

-- 产品分类
CREATE TABLE IF NOT EXISTS categories (
    id          INTEGER PRIMARY KEY,
    slug        TEXT    NOT NULL UNIQUE,
    sort_order  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS category_translations (
    category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
    locale      TEXT    NOT NULL REFERENCES locales(code),
    name        TEXT    NOT NULL CHECK (length(trim(name)) > 0),
    PRIMARY KEY (category_id, locale)
);

-- 产品代号登记表：代号永久保留，停用只置 is_active = 0；name 为内部代号名称
CREATE TABLE IF NOT EXISTS product_codes (
    code        TEXT    PRIMARY KEY,
    name        TEXT    NOT NULL,
    note        TEXT,
    is_active   INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1))
);

-- 颜色代码登记表：仅用于校验完整 SKU 的颜色后缀，不做展示
CREATE TABLE IF NOT EXISTS color_codes (
    code        TEXT    PRIMARY KEY
);

-- 产品型号主表：新规则由代号 + 版本 + 通信方式生成型号；旧型号整串保留
-- 通信枚举：WF = Wi-Fi，TH = Thread，LT = LTE，SG = Sub-G，LR = LoRa
CREATE TABLE IF NOT EXISTS product_models (
    id          INTEGER PRIMARY KEY,
    scheme      TEXT    NOT NULL DEFAULT 'standard'
                CHECK (scheme IN ('standard', 'legacy')),
    code        TEXT    REFERENCES product_codes(code),
    version     INTEGER CHECK (version IS NULL OR version BETWEEN 1 AND 99),
    comm_code   TEXT    CHECK (comm_code IS NULL OR comm_code IN ('WF', 'TH', 'LT', 'SG', 'LR')),
    model       TEXT    NOT NULL UNIQUE,
    note        TEXT,
    CHECK (
        (scheme = 'legacy' AND code IS NULL AND version IS NULL AND comm_code IS NULL)
        OR
        (scheme = 'standard' AND code IS NOT NULL AND version IS NOT NULL AND comm_code IS NOT NULL)
    ),
    CHECK (
        scheme = 'legacy'
        OR model = 'QP-' || code || '-' || printf('%02d', version) || '-' || comm_code
    ),
    UNIQUE (code, version, comm_code)
);

-- 产品
CREATE TABLE IF NOT EXISTS products (
    id               INTEGER PRIMARY KEY,
    slug             TEXT    NOT NULL UNIQUE,
    model_id         INTEGER NOT NULL REFERENCES product_models(id),
    sku              TEXT    UNIQUE,
    category_id      INTEGER REFERENCES categories(id) ON DELETE SET NULL,
    status           TEXT    NOT NULL DEFAULT 'active'
                     CHECK (status IN ('active', 'discontinued', 'upcoming')),
    released_on      TEXT,                      -- ISO 日期 YYYY-MM-DD
    discontinued_on  TEXT,
    sort_order       INTEGER NOT NULL DEFAULT 0,
    CHECK (discontinued_on IS NULL OR released_on IS NULL OR discontinued_on >= released_on)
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

-- 传感器参数：主键为产品 + 类型，不再使用无引用的代理 ID
CREATE TABLE IF NOT EXISTS sensors (
    product_id  INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    type_key    TEXT    NOT NULL REFERENCES sensor_types(key),
    range_min   REAL,
    range_max   REAL,
    accuracy    TEXT,                           -- 如 ±0.3 °C
    resolution  TEXT,                           -- 如 0.1
    sort_order  INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (product_id, type_key),
    CHECK (range_min IS NULL OR range_max IS NULL OR range_min <= range_max)
);

-- 产品素材：图片 / 视频 / 3D 模型
CREATE TABLE IF NOT EXISTS assets (
    id          INTEGER PRIMARY KEY,
    product_id  INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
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

-- FAQ：可关联多个产品
CREATE TABLE IF NOT EXISTS faqs (
    id           INTEGER PRIMARY KEY,
    slug         TEXT    NOT NULL UNIQUE,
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

-- 跨产品关联：successor / predecessor / related / accessory
CREATE TABLE IF NOT EXISTS product_relations (
    product_id          INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    related_product_id  INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    relation            TEXT    NOT NULL DEFAULT 'related'
                        CHECK (relation IN ('related', 'accessory', 'successor', 'predecessor')),
    sort_order          INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (product_id, related_product_id),
    CHECK (product_id <> related_product_id)
);

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_model ON products(model_id);
CREATE INDEX IF NOT EXISTS idx_products_status ON products(status);
CREATE INDEX IF NOT EXISTS idx_assets_product ON assets(product_id);
CREATE INDEX IF NOT EXISTS idx_documents_product ON documents(product_id);
CREATE INDEX IF NOT EXISTS idx_faq_products_product ON faq_products(product_id);
