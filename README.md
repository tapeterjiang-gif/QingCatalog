# QingCatalog

青萍双语产品目录、产品详情、型号总览、型号规则、常见问题和报价单。页面可部署至静态服务器，也可直接打开根目录的 HTML 文件。

## 本地预览

在项目根目录运行以下命令，再打开 [产品目录](http://127.0.0.1:8765/index.html)。

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

## 页面维护

- 页面正文在根目录的六个 HTML 文件中。公共导航、页脚和语言按钮在 `templates/` 中维护。
- `js/core/` 管理翻译、页面初始化、数据加载和 FAQ 共用逻辑。`js/pages/` 按页面加载。保留普通脚本和固定加载顺序以兼容直接打开文件。
- `css/base.css` 定义颜色、字号和页面宽度。`css/components.css` 管理公共组件，`css/pages/` 管理各页布局及断点，`css/typography.css` 统一文字层级。
- `js/quote/` 分别维护报价资料、翻译、浏览器存储、PDF 导出和编辑交互。报价单继续使用独立的 `quote.css` 和 `quote-print.css`。

修改模板、脚本或样式后运行 `python3 scripts/build.py`，同步公共区域及资源版本号。新增页面依赖时修改该脚本的 `resources()`。生成的 HTML 与源文件一起提交。

## 目录数据

SQLite 数据库位于 `db/qingcatalog.sqlite3`。修改数据时保持 `db/schema.sql` 和 `db/seed.sql` 可重建现库。型号解析在 `scripts/model_rules.py` 中维护。需要试验时，用 `python3 scripts/init_db.py --db /tmp/qingcatalog-test.sqlite3` 创建单独的数据库。

```sh
python3 scripts/validate_models.py
python3 scripts/export_json.py
python3 scripts/build.py
python3 -m unittest discover -s tests -v
```

导出同时更新 `dist/` 中的目录、产品详情、FAQ、型号总览和离线数据包。HTTP 访问时型号总览仅请求 `model-overview.json`。直接打开 HTML 时从 `catalog-data.js` 读取数据。请一并发布这些文件。

数据测试使用 Python 3.9 及以上版本的标准库，在临时目录重建数据库并对比导出结果。当前 Dany 2 的示例媒体缺失会在导出时提示，补齐后移除测试中的对应例外。

## 报价单

中英文价格独立，阶梯区间共享。每次编辑会将报价及当时的默认值保存在当前浏览器。下次加载时，未修改的字段跟随新默认值，手工修改的字段保留。旧存档缺少默认值快照时优先保留已有报价。清空价格会写入空值。

报价单中的 CGGK1 仍为独立报价项，尚未指定对应的插座温度计具体型号。报价数据包含在静态文件中，发布前检查公开范围。

## 浏览器回归测试

启动预览服务后，使用安装了 Chrome 和 Node.js 的环境运行以下命令。测试依赖安装在临时目录，网站本身无需 Node.js。

```sh
deps=$(mktemp -d)
npm install --prefix "$deps" playwright-core@1.66.0
NODE_PATH="$deps/node_modules" node tests/browser.cjs
```

测试使用独立的浏览器上下文，覆盖在线和离线页面、语言切换、停售过滤、产品型号切换、FAQ 展开收起、报价迁移、导出失败重试及中英文 PDF 下载。预览地址可通过环境变量 `BASE_URL` 更改，地址末尾保留斜杠。
