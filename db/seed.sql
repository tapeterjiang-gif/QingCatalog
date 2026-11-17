-- QingCatalog 示例数据（仅用于验证结构与导出流程）
-- 注意：规格数值、传感器参数与文案均为示例，不代表青萍真实产品参数。
-- 正式维护时请直接修改数据库中的示例行，或删除后录入真实资料。
-- 语言：zh-Hans 为源语言；zh-Hant / en / ja 提供翻译；de 已登记但暂未启用。

INSERT INTO locales (code, name, fallback, is_active, sort_order) VALUES
    ('zh-Hans', '简体中文', NULL, 1, 10),
    ('zh-Hant', '繁體中文', 'zh-Hans', 1, 20),
    ('en', 'English', 'zh-Hans', 1, 30),
    ('ja', '日本語', 'en', 1, 40),
    ('de', 'Deutsch', 'en', 0, 50);

INSERT INTO categories (id, slug, sort_order) VALUES
    (1, 'air-monitoring', 10),
    (2, 'temp-humidity', 20);

INSERT INTO category_translations (category_id, locale, name) VALUES
    (1, 'zh-Hans', '空气检测'),
    (1, 'zh-Hant', '空氣檢測'),
    (1, 'en', 'Air Monitoring'),
    (1, 'ja', '空気品質モニタリング'),
    (2, 'zh-Hans', '温湿度监测'),
    (2, 'zh-Hant', '溫濕度監測'),
    (2, 'en', 'Temperature & Humidity'),
    (2, 'ja', '温湿度モニタリング');

-- 型号规则登记表（新增代号必须先在此登记）
INSERT INTO product_codes (code, name, note, is_active) VALUES
    ('DANY', 'Dany', '首个产品代号', 1),
    ('GOOSE', 'Goose', '型号规则文档中的已登记代号', 1);

INSERT INTO color_codes (code) VALUES
    ('WH'),
    ('SV'),
    ('BK'),
    ('BL'),
    ('BG'),
    ('GN'),
    ('GY');

-- 型号主表：旧型号整串保留；新规则由代号 + 版本 + 通信方式生成
INSERT INTO product_models (id, scheme, code, version, comm_code, model, note) VALUES
    (1, 'legacy', NULL, NULL, NULL, 'QP-AM-100', '示例旧编号，不参与新规则'),
    (2, 'legacy', NULL, NULL, NULL, 'QP-TH-100', '示例旧编号，不参与新规则'),
    (3, 'standard', 'GOOSE', 3, 'TH', 'QP-GOOSE-03-TH', '规则文档示例：Goose 第三版 Thread'),
    (4, 'standard', 'DANY', 2, 'WF', 'QP-DANY-02-WF', '第一个产品');

-- 产品引用型号主表；第一个产品使用 QP-DANY-02-WF，停售示例继续使用旧编号
INSERT INTO products (id, slug, model_id, sku, category_id, status,
                      released_on, discontinued_on, sort_order) VALUES
    (1, 'sample-air-monitor', 4, NULL, 1, 'active', '2025-03-01', NULL, 10),
    (2, 'sample-temp-rh-monitor', 2, 'QP-TH-100-CN', 2, 'discontinued', '2022-06-01', '2024-12-31', 20);

INSERT INTO product_translations (product_id, locale, name, summary, description) VALUES
    (1, 'zh-Hans',
     '空气检测仪Lite版2代',
     '同时监测 PM2.5、PM10、CO₂、温度与湿度的桌面空气检测仪。',
     '本产品为 QingCatalog 的结构示例，用于演示规格、传感器、素材、文档与 FAQ 的完整关联；正式发布前请替换为真实资料。'),
    (1, 'zh-Hant',
     '空氣檢測儀 Lite 版 2 代',
     '同時監測 PM2.5、PM10、CO₂、溫度與濕度的桌面空氣檢測儀。',
     '本產品為 QingCatalog 的結構示例，用於演示規格、感測器、素材、文件與常見問題的完整關聯；正式發布前請替換為真實資料。'),
    (1, 'en',
     'Air Monitor Lite (2nd Gen)',
     'A desktop air monitor that tracks PM2.5, PM10, CO2, temperature and humidity.',
     'This entry is a structural sample demonstrating linked specs, sensors, assets, documents and FAQs. Replace it with real product data before publishing.'),
    (1, 'ja',
     '空気品質モニター Lite 第2世代',
     'PM2.5、PM10、CO₂、温度、湿度を同時に測定するデスクトップ型空気品質モニター。',
     '本製品は QingCatalog の構造サンプルであり、仕様、センサー、素材、ドキュメント、FAQ の関連付けを示すものです。正式公開前に実際の情報へ置き換えてください。'),
    (2, 'zh-Hans',
     '示例温湿度计',
     '电子墨水屏温湿度计，已停售，历史资料继续保留。',
     '本产品为 QingCatalog 的结构示例，用于演示停售产品的资料保留与后继产品关联。'),
    (2, 'zh-Hant',
     '示例溫濕度計',
     '電子墨水螢幕溫濕度計，已停售，歷史資料繼續保留。',
     '本產品為 QingCatalog 的結構示例，用於演示停售產品的資料保留與後繼產品關聯。'),
    (2, 'en',
     'Sample Temp & RH Monitor',
     'An e-ink temperature and humidity monitor; discontinued with documentation retained.',
     'Structural sample showing retained documentation and successor relations for a discontinued product.'),
    (2, 'ja',
     'サンプル温湿度計',
     '電子ペーパーディスプレイ搭載の温湿度計。販売終了後も資料を引き続き保持しています。',
     '販売終了製品の資料保持と後継製品の関連を示す QingCatalog の構造サンプルです。');

INSERT INTO spec_definitions (id, key, group_key, unit, data_type, sort_order) VALUES
    (1, 'dimensions', 'general', 'mm', 'text', 10),
    (2, 'weight', 'general', 'g', 'number', 20),
    (3, 'operating_temperature', 'general', '°C', 'text', 30),
    (4, 'power_input', 'power', NULL, 'text', 40),
    (5, 'battery_capacity', 'power', 'mAh', 'number', 50),
    (6, 'battery_type', 'power', NULL, 'text', 60),
    (7, 'wifi', 'connectivity', NULL, 'text', 70),
    (8, 'bluetooth', 'connectivity', NULL, 'text', 80),
    (9, 'upload_interval', 'connectivity', 's', 'number', 90),
    (10, 'display_resolution', 'general', 'px', 'text', 35),
    (11, 'charging_port', 'power', NULL, 'text', 45);

INSERT INTO spec_definition_translations (spec_definition_id, locale, name) VALUES
    (1, 'zh-Hans', '尺寸'), (1, 'zh-Hant', '尺寸'), (1, 'en', 'Dimensions'), (1, 'ja', '寸法'),
    (2, 'zh-Hans', '重量'), (2, 'zh-Hant', '重量'), (2, 'en', 'Weight'), (2, 'ja', '重量'),
    (3, 'zh-Hans', '工作温度'), (3, 'zh-Hant', '工作溫度'), (3, 'en', 'Operating temperature'), (3, 'ja', '動作温度'),
    (4, 'zh-Hans', '电源输入'), (4, 'zh-Hant', '電源輸入'), (4, 'en', 'Power input'), (4, 'ja', '電源入力'),
    (5, 'zh-Hans', '电池容量'), (5, 'zh-Hant', '電池容量'), (5, 'en', 'Battery capacity'), (5, 'ja', 'バッテリー容量'),
    (6, 'zh-Hans', '电池类型'), (6, 'zh-Hant', '電池類型'), (6, 'en', 'Battery type'), (6, 'ja', 'バッテリータイプ'),
    (7, 'zh-Hans', '无线网络'), (7, 'zh-Hant', '無線網路'), (7, 'en', 'Wi-Fi'), (7, 'ja', 'Wi-Fi'),
    (8, 'zh-Hans', '蓝牙'), (8, 'zh-Hant', '藍牙'), (8, 'en', 'Bluetooth'), (8, 'ja', 'Bluetooth'),
    (9, 'zh-Hans', '数据上报间隔'), (9, 'zh-Hant', '資料上報間隔'), (9, 'en', 'Data upload interval'), (9, 'ja', 'データ送信間隔'),
    (10, 'zh-Hans', '屏幕分辨率'), (10, 'zh-Hant', '螢幕解析度'), (10, 'en', 'Display resolution'), (10, 'ja', '画面解像度'),
    (11, 'zh-Hans', '充电接口'), (11, 'zh-Hant', '充電接口'), (11, 'en', 'Charging port'), (11, 'ja', '充電ポート');

INSERT INTO product_specs (product_id, spec_key, value, note) VALUES
    (1, 'dimensions', '76 × 65 × 49', NULL),
    (1, 'weight', '400', NULL),
    (1, 'operating_temperature', '-10 ~ 50', NULL),
    (1, 'display_resolution', '502 × 410', NULL),
    (1, 'power_input', '5 V ⎓ 1 A', NULL),
    (1, 'charging_port', 'USB-C', NULL),
    (1, 'battery_capacity', '2000', NULL),
    (1, 'battery_type', '可充电锂电池', NULL),
    (1, 'wifi', 'IEEE 802.11a/b/g/n/ac/ax', NULL),
    (1, 'bluetooth', '5.0', NULL),
    (1, 'upload_interval', '60', NULL),
    (2, 'dimensions', '60 × 60 × 24', NULL),
    (2, 'weight', '45', NULL),
    (2, 'operating_temperature', '0 ~ 50', NULL),
    (2, 'battery_type', 'AAA × 2', NULL);

INSERT INTO sensor_types (key, unit) VALUES
    ('pm25', 'µg/m³'),
    ('pm10', 'µg/m³'),
    ('co2', 'ppm'),
    ('temperature', '°C'),
    ('humidity', '%RH');

INSERT INTO sensor_type_translations (sensor_type_key, locale, name) VALUES
    ('pm25', 'zh-Hans', 'PM2.5'), ('pm25', 'zh-Hant', 'PM2.5'), ('pm25', 'en', 'PM2.5'), ('pm25', 'ja', 'PM2.5'),
    ('pm10', 'zh-Hans', 'PM10'), ('pm10', 'zh-Hant', 'PM10'), ('pm10', 'en', 'PM10'), ('pm10', 'ja', 'PM10'),
    ('co2', 'zh-Hans', '二氧化碳'), ('co2', 'zh-Hant', '二氧化碳'), ('co2', 'en', 'CO₂'), ('co2', 'ja', '二酸化炭素'),
    ('temperature', 'zh-Hans', '温度'), ('temperature', 'zh-Hant', '溫度'), ('temperature', 'en', 'Temperature'), ('temperature', 'ja', '温度'),
    ('humidity', 'zh-Hans', '湿度'), ('humidity', 'zh-Hant', '濕度'), ('humidity', 'en', 'Humidity'), ('humidity', 'ja', '湿度');

INSERT INTO sensors (product_id, type_key, range_min, range_max, accuracy, resolution, sort_order) VALUES
    (1, 'pm25', 0, 999, '±10 %', '1', 10),
    (1, 'pm10', 0, 999, NULL, NULL, 15),
    (1, 'co2', 400, 9999, '±50 ppm', '1', 20),
    (1, 'temperature', -10, 60, '±0.3 °C', '0.1', 30),
    (1, 'humidity', 0, 99, '±3 %RH', '0.1', 40),
    (2, 'temperature', 0, 50, '±0.5 °C', '0.1', 10),
    (2, 'humidity', 10, 90, '±5 %RH', '1', 20);

INSERT INTO assets (id, product_id, type, path, mime, sort_order) VALUES
    (1, 1, 'image', 'media/images/sample-air-monitor/front.webp', 'image/webp', 10),
    (2, 1, 'image', 'media/images/sample-air-monitor/back.webp', 'image/webp', 20),
    (3, 1, 'video', 'media/videos/sample-air-monitor/overview.mp4', 'video/mp4', 30),
    (4, 1, 'model_3d', 'media/models/sample-air-monitor/model.glb', 'model/gltf-binary', 40),
    (5, 2, 'image', 'media/images/sample-temp-rh-monitor/front.webp', 'image/webp', 10);

INSERT INTO asset_translations (asset_id, locale, title) VALUES
    (1, 'zh-Hans', '正面'), (1, 'zh-Hant', '正面'), (1, 'en', 'Front'), (1, 'ja', '正面'),
    (2, 'zh-Hans', '背面'), (2, 'zh-Hant', '背面'), (2, 'en', 'Back'), (2, 'ja', '背面'),
    (3, 'zh-Hans', '产品概览'), (3, 'zh-Hant', '產品概覽'), (3, 'en', 'Product overview'), (3, 'ja', '製品概要'),
    (4, 'zh-Hans', '3D 模型'), (4, 'zh-Hant', '3D 模型'), (4, 'en', '3D model'), (4, 'ja', '3Dモデル'),
    (5, 'zh-Hans', '正面'), (5, 'zh-Hant', '正面'), (5, 'en', 'Front'), (5, 'ja', '正面');

INSERT INTO documents (id, product_id, type, path, lang, version, issued_on, sort_order) VALUES
    (1, 1, 'manual', 'media/documents/sample-air-monitor/manual-zh.pdf', 'zh-Hans', 'v1.0', '2025-03-01', 10),
    (2, 1, 'manual', 'media/documents/sample-air-monitor/manual-en.pdf', 'en', 'v1.0', '2025-03-01', 20),
    (3, 1, 'datasheet', 'media/documents/sample-air-monitor/datasheet-en.pdf', 'en', 'v1.0', '2025-03-01', 30),
    (4, 1, 'certification', 'media/documents/sample-air-monitor/ce-certificate.pdf', NULL, NULL, '2025-01-15', 40),
    (5, 2, 'manual', 'media/documents/sample-temp-rh-monitor/manual-zh.pdf', 'zh-Hans', 'v2.1', '2022-06-01', 10);

INSERT INTO document_translations (document_id, locale, title) VALUES
    (1, 'zh-Hans', '说明书（中文）'), (1, 'zh-Hant', '說明書（中文）'), (1, 'en', 'User manual (Chinese)'), (1, 'ja', '取扱説明書（中国語）'),
    (2, 'zh-Hans', '说明书（英文）'), (2, 'zh-Hant', '說明書（英文）'), (2, 'en', 'User manual (English)'), (2, 'ja', '取扱説明書（英語）'),
    (3, 'zh-Hans', '数据表'), (3, 'zh-Hant', '資料表'), (3, 'en', 'Datasheet'), (3, 'ja', 'データシート'),
    (4, 'zh-Hans', 'CE 认证'), (4, 'zh-Hant', 'CE 認證'), (4, 'en', 'CE certificate'), (4, 'ja', 'CE 認証'),
    (5, 'zh-Hans', '说明书（中文）'), (5, 'zh-Hant', '說明書（中文）'), (5, 'en', 'User manual (Chinese)'), (5, 'ja', '取扱説明書（中国語）');

INSERT INTO faqs (id, slug, sort_order) VALUES
    (1, 'wi-fi-setup', 10),
    (2, 'language-support', 20),
    (3, 'legacy-firmware', 30);

INSERT INTO faq_translations (faq_id, locale, question, answer) VALUES
    (1, 'zh-Hans',
     '如何为设备配置 Wi-Fi？',
     '在配套 App 中选择「添加设备」，按提示输入 2.4 GHz Wi-Fi 名称与密码，设备联网成功后屏幕会显示网络图标。'),
    (1, 'zh-Hant',
     '如何為裝置設定 Wi-Fi？',
     '在配套 App 中選擇「新增裝置」，依提示輸入 2.4 GHz Wi-Fi 名稱與密碼，裝置連網成功後螢幕會顯示網路圖示。'),
    (1, 'en',
     'How do I set up Wi-Fi on the device?',
     'Open the companion app, choose "Add device", then enter your 2.4 GHz Wi-Fi name and password. A network icon appears on screen once connected.'),
    (1, 'ja',
     'デバイスの Wi-Fi を設定するには？',
     '専用アプリで「デバイスを追加」を選択し、2.4 GHz の Wi-Fi 名とパスワードを入力します。接続に成功すると、画面にネットワークアイコンが表示されます。'),
    (2, 'zh-Hans',
     '设备支持哪些语言？',
     '设备界面与配套 App 均支持简体中文和英文，可在 App 设置中切换。'),
    (2, 'zh-Hant',
     '裝置支援哪些語言？',
     '裝置介面與配套 App 均支援簡體中文和英文，可在 App 設定中切換。'),
    (2, 'en',
     'Which languages are supported?',
     'The device interface and companion app support Simplified Chinese and English, switchable in app settings.'),
    (2, 'ja',
     'デバイスはどの言語に対応していますか？',
     'デバイス画面と専用アプリは簡体字中国語と英語に対応しており、アプリの設定で切り替えられます。'),
    (3, 'zh-Hans',
     '停售产品还能获得固件更新吗？',
     '停售产品在停售后至少两年内继续提供必要的固件更新，历史说明书与认证资料长期保留。'),
    (3, 'zh-Hant',
     '停售產品還能獲得韌體更新嗎？',
     '停售產品在停售後至少兩年內繼續提供必要的韌體更新，歷史說明書與認證資料長期保留。'),
    (3, 'en',
     'Do discontinued products still receive firmware updates?',
     'Discontinued products receive essential firmware updates for at least two years after discontinuation. Historical manuals and certificates remain available.'),
    (3, 'ja',
     '販売終了製品もファームウェア更新を受けられますか？',
     '販売終了後も少なくとも 2 年間は必要なファームウェア更新を提供し、過去の取扱説明書と認証資料は長期保存します。');

INSERT INTO faq_products (faq_id, product_id, sort_order) VALUES
    (1, 1, 10),
    (2, 1, 20),
    (2, 2, 20),
    (3, 2, 10);

INSERT INTO product_relations (product_id, related_product_id, relation, sort_order) VALUES
    (2, 1, 'successor', 10);
