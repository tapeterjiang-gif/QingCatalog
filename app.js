(() => {
  "use strict";

  const DATA_BASE = "dist/";
  const LANG_KEY = "qingping.catalog.lang";

  const STRINGS = {
    "zh-Hans": {
      navOverview: "型号总览",
      overviewTitle: "产品型号总览",
      overviewLede: "按产品代号查阅各版本与配置，产品脉络一目了然。",
      overviewProduct: "产品",
      overviewModel: "型号 / SKU",
      overviewName: "品名",
      overviewConnection: "主要通信方式",
      overviewColor: "颜色",
      overviewCustom: "定制配置",
      overviewPlatform: "支持平台",
      overviewEmpty: "暂无产品型号。",
      overviewScroll: "左右滑动，查看完整配置",
      overviewFamilies: "个产品代号",
      overviewModels: "条型号",
      showDiscontinued: "显示停售型号",

      htmlLang: "zh-Hans",
      titleHome: "产品目录 · 青萍 Qingping",
      titleProduct: "产品详情 · 青萍 Qingping",
      titleFaq: "常见问题 · 青萍 Qingping",
      descHome: "青萍产品目录：产品规格、传感器参数、产品文档与常见问题。",
      descProduct: "青萍产品详情：规格、传感器参数、产品文档与常见问题。",
      descFaq: "青萍产品常见问题与解答。",
      skip: "跳到主要内容",
      navLabel: "主导航",
      navProducts: "产品目录",
      navFaq: "常见问题",
      navRules: "型号规则",
      titleRules: "产品型号规则 · 青萍 Qingping",
      descRules: "青萍产品型号规则：编号格式、产品代号、通信、定制与颜色代码。",
      langGroup: "语言",
      slogan: "看见环境，让舒适有据可依。",
      productsEyebrow: "产品",
      productsTitle: "全系产品",
      catalogTitle: "产品目录",
      catalogLede: "查阅产品规格、传感器参数与使用资料。从在售到停售，每一款产品的资料都在这里。",
      productsLede: "包含在售与已停售产品，历史资料长期保留。",
      loading: "正在加载…",
      loadError: "数据加载失败，请确认已生成 dist/ 下的 JSON 文件。",
      noProducts: "暂无产品。",
      noFaqs: "暂无常见问题。",
      faqTitle: "常见问题",
      viewAllFaqs: "查看全部问题",
      footerData: "公开数据 JSON",
      model: "型号",
      modelTabsTitle: "产品型号：",
      sku: "SKU",
      released: "上市时间",
      discontinuedOn: "停售时间",
      specsTitle: "产品规格",
      sensorsTitle: "传感器参数",
      logisticsTitle: "物流规格",
      sensorName: "传感器",
      sensorRange: "量程",
      sensorAccuracy: "精度",
      docsTitle: "产品文档",
      complianceTitle: "认证与合规",
      complianceCertifications: "市场准入",
      complianceCalibration: "校准证书",
      complianceTransport: "运输与电池报告",
      complianceRef: "编号",
      complianceIssued: "签发",
      complianceValidUntil: "有效期至",
      complianceLongTerm: "长期有效",
      complianceValid: "有效",
      complianceExpired: "已过期",
      complianceAttachments: "附件",
      productTabsLabel: "产品内容",
      productTabInfo: "产品信息",
      marketLabels: { CN: "中国", EU: "欧盟", NA: "北美", JP: "日本", KR: "韩国", GLOBAL: "国际" },
      download: "下载",
      assetsTitle: "产品素材",
      faqProductTitle: "常见问题",
      faqOtherCategory: "其他问题",
      discontinuedNotice: "该产品已停售，页面资料继续保留供查阅。",
      upcomingNotice: "该产品尚未上市，资料可能继续更新。",
      notFoundTitle: "未找到该产品",
      notFoundBody: "链接可能已失效，或产品尚未发布。",
      backToProducts: "返回产品列表",
      faqDevice: "选择设备",
      faqGeneral: "通用问题",
      expandAll: "全部展开",
      collapseAll: "全部收起",
      relatedProducts: "关联产品",
      noValue: "—",
      docTypes: { manual: "说明书", datasheet: "数据表", certification: "认证" },
      assetTypes: { image: "图片", video: "视频", model_3d: "3D 模型" },
      groupLabels: { general: "一般规格", power: "供电", sensor: "传感" },
      langNames: { "zh-Hans": "简体中文", en: "English" },
      statuses: { active: "在售", discontinued: "已停售", upcoming: "即将上市" },
      statusTabs: { active: "在售", discontinued: "停售" },
      statusTabsLabel: "产品状态",
    },
    en: {
      navOverview: "Model overview",
      overviewTitle: "Product model overview",
      overviewLede: "Explore each product family, version and configuration.",
      overviewProduct: "Product",
      overviewModel: "Model / SKU",
      overviewName: "Product name",
      overviewConnection: "Primary communication",
      overviewColor: "Color",
      overviewCustom: "Customization",
      overviewPlatform: "Platforms",
      overviewEmpty: "No product models available.",
      overviewScroll: "Scroll sideways to view all configurations",
      overviewFamilies: "product families",
      overviewModels: "models",
      showDiscontinued: "Show discontinued models",

      htmlLang: "en",
      titleHome: "Product Catalog · Qingping",
      titleProduct: "Product · Qingping",
      titleFaq: "FAQ · Qingping",
      descHome: "Qingping product catalog: specifications, sensor data, documentation and FAQs.",
      descProduct: "Qingping product details: specifications, sensor data, documentation and FAQs.",
      descFaq: "Frequently asked questions about Qingping products.",
      skip: "Skip to main content",
      navLabel: "Main navigation",
      navProducts: "Product Catalog",
      navFaq: "FAQ",
      navRules: "Model rules",
      titleRules: "Model numbering · Qingping",
      descRules: "Qingping model numbering: format, product codes, communication, customization and color.",
      langGroup: "Language",
      slogan: "See your environment. Know your comfort.",
      productsEyebrow: "Products",
      productsTitle: "The full range",
      catalogTitle: "Product Catalog",
      catalogLede: "Specifications, sensor data and resources for every Qingping product. Current and discontinued, all in one place.",
      productsLede: "Current and discontinued products, with documentation kept available.",
      loading: "Loading…",
      loadError: "Could not load data. Make sure the JSON files in dist/ have been generated.",
      noProducts: "No products available.",
      noFaqs: "No FAQs available.",
      faqTitle: "Frequently asked questions",
      viewAllFaqs: "View all questions",
      footerData: "Public JSON",
      model: "Model",
      modelTabsTitle: "Product models:",
      sku: "SKU",
      released: "Released",
      discontinuedOn: "Discontinued",
      specsTitle: "Specifications",
      sensorsTitle: "Sensors",
      logisticsTitle: "Logistics specifications",
      sensorName: "Sensor",
      sensorRange: "Range",
      sensorAccuracy: "Accuracy",
      docsTitle: "Documentation",
      complianceTitle: "Certifications & Compliance",
      complianceCertifications: "Market approvals",
      complianceCalibration: "Calibration certificates",
      complianceTransport: "Transport & battery reports",
      complianceRef: "Ref.",
      complianceIssued: "Issued",
      complianceValidUntil: "Valid until",
      complianceLongTerm: "No expiry",
      complianceValid: "Valid",
      complianceExpired: "Expired",
      complianceAttachments: "Attachments",
      productTabsLabel: "Product content",
      productTabInfo: "Product information",
      marketLabels: { CN: "China", EU: "EU", NA: "North America", JP: "Japan", KR: "Korea", GLOBAL: "Global" },
      download: "Download",
      assetsTitle: "Product assets",
      faqProductTitle: "FAQ",
      faqOtherCategory: "Other questions",
      discontinuedNotice: "This product has been discontinued. Its documentation remains available for reference.",
      upcomingNotice: "This product has not launched yet. Details may still change.",
      notFoundTitle: "Product not found",
      notFoundBody: "The link may be out of date, or the product has not been published.",
      backToProducts: "Back to products",
      faqDevice: "Select device",
      faqGeneral: "General questions",
      expandAll: "Expand all",
      collapseAll: "Collapse all",
      relatedProducts: "Related products",
      noValue: "—",
      docTypes: { manual: "Manual", datasheet: "Datasheet", certification: "Certificate" },
      assetTypes: { image: "Image", video: "Video", model_3d: "3D model" },
      groupLabels: { general: "General", power: "Power", sensor: "Sensing" },
      langNames: { "zh-Hans": "Simplified Chinese", en: "English" },
      statuses: { active: "On sale", discontinued: "Discontinued", upcoming: "Coming soon" },
      statusTabs: { active: "On sale", discontinued: "Discontinued" },
      statusTabsLabel: "Product status",
    },
  };

  const LOCALE_FALLBACK = {
    "zh-Hans": [],
    en: ["zh-Hans"],
  };

  const state = {
    lang: initialLang(),
    index: null,
    faqs: null,
    product: null,
    overviewProducts: null,
    showDiscontinued: true,
    status: "active",
    selectedModel: null,
    notFound: false,
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function initialLang() {
    try {
      const stored = localStorage.getItem(LANG_KEY);
      if (stored === "zh") return "zh-Hans";
      if (stored && STRINGS[stored]) return stored;
    } catch (error) {
      /* localStorage unavailable */
    }
    const preferred = (navigator.language || "").toLowerCase();
    return preferred.startsWith("zh") ? "zh-Hans" : "en";
  }

  function t(key) {
    const value = STRINGS[state.lang] ? STRINGS[state.lang][key] : undefined;
    return value === undefined ? STRINGS["zh-Hans"][key] || key : value;
  }

  function localize(value) {
    if (!value) return "";
    if (typeof value === "string") return value;
    const chain = [
      state.lang,
      ...(LOCALE_FALLBACK[state.lang] || []),
      "zh-Hans",
      "en",
    ];
    for (const locale of chain) {
      if (value[locale]) return value[locale];
    }
    const first = Object.values(value).find((item) => item);
    return first || "";
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function statusLabel(status) {
    const labels = t("statuses");
    return labels[status] || status;
  }

  function mapLabel(map, key) {
    return map[key] || key;
  }

  function langLabel(lang) {
    if (!lang) return "";
    const labels = t("langNames");
    const code = lang === "zh" ? "zh-Hans" : lang;
    return labels[code] || lang;
  }

  function fmtNum(value) {
    return value == null ? "" : String(value);
  }

  function statusBadge(status) {
    if (!status) return "";
    return `<span class="status ${esc(status)}">${esc(statusLabel(status))}</span>`;
  }

  let bundlePromise = null;

  // 直接双击打开（file://）时浏览器禁止 fetch 本地 JSON，改用导出的数据包。
  function loadDataBundle() {
    if (bundlePromise) return bundlePromise;
    bundlePromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `${DATA_BASE}catalog-data.js?t=${Date.now()}`;
      script.onload = () => resolve(window.QINGCATALOG_DATA || {});
      script.onerror = () => reject(new Error("catalog-data.js: failed to load"));
      document.head.append(script);
    });
    return bundlePromise;
  }

  async function loadJSON(path) {
    if (location.protocol === "file:") {
      const bundle = await loadDataBundle();
      if (!(path in bundle)) throw new Error(`catalog-data.js: missing ${path}`);
      return bundle[path];
    }
    const response = await fetch(DATA_BASE + path, { cache: "no-cache" });
    if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`);
    return response.json();
  }

  function setMeta(title, description) {
    document.title = title;
    const meta = $('meta[name="description"]');
    if (meta) meta.setAttribute("content", description);
  }

  function setPageMeta() {
    const page = document.body.dataset.page;
    if (page === "home") setMeta(t("titleHome"), t("descHome"));
    else if (page === "faqs") setMeta(t("titleFaq"), t("descFaq"));
    else if (page === "product") setMeta(t("titleProduct"), t("descProduct"));
    else if (page === "rules") setMeta(t("titleRules"), t("descRules"));
    else if (page === "overview") setMeta(`${t("overviewTitle")} · Qingping`, t("overviewLede"));
  }

  function applyStaticI18n() {
    document.documentElement.lang = t("htmlLang");
    $$("[data-i18n]").forEach((element) => {
      element.textContent = t(element.dataset.i18n);
    });
    $$("[data-i18n-placeholder]").forEach((element) => {
      element.placeholder = t(element.dataset.i18nPlaceholder);
    });
    $$("[data-i18n-aria]").forEach((element) => {
      element.setAttribute("aria-label", t(element.dataset.i18nAria));
    });
    $$("[data-set-lang]").forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.setLang === state.lang ? "true" : "false");
    });
  }

  function bindImageFallbacks(root) {
    $$("img[data-hide-on-error]", root).forEach((image) => {
      const handleError = () => {
        const visual = image.closest(".card-visual");
        if (visual) visual.classList.remove("has-cover");
        const figure = image.closest("figure");
        if (figure) figure.remove();
        else image.remove();
      };
      image.addEventListener("error", handleError, { once: true });
      if (image.complete && image.naturalWidth === 0) handleError();
    });
  }

  let revealObserver = null;

  function observeReveals(root = document) {
    const elements = $$(".reveal:not(.is-visible)", root);
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
      );
    }
    elements.forEach((element) => revealObserver.observe(element));
  }

  function productCard(product, index) {
    const sensors = product.sensors || [];
    const visibleSensors = sensors.slice(0, 4);
    const extraSensors = sensors.length - visibleSensors.length;
    const hasCover = Boolean(product.cover);
    const catalogLabel =
      product.code_name && product.version
        ? `${product.code_name} ${product.version}${product.model_parts?.custom === "L" ? " Lite" : ""}`
        : product.model;
    return `
      <a class="product-card reveal" style="--delay:${index * 50}ms" href="product.html?slug=${encodeURIComponent(product.slug)}">
        <div class="card-visual ${product.status === "discontinued" ? "is-discontinued" : ""} ${hasCover ? "has-cover" : ""}">
          <span class="card-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
          ${hasCover ? `<img class="card-cover" src="${esc(product.cover)}" alt="" data-hide-on-error>` : ""}
          <img class="card-mark" src="assets/brand/qingping-q-white.svg" alt="" aria-hidden="true">
        </div>
        <div class="card-body">
          <div class="card-heading">
            <span class="card-sub">${esc(catalogLabel)}</span>
            <h3 class="card-title">${esc(localize(product.name))}</h3>
          </div>
          <p class="card-summary">${esc(localize(product.summary))}</p>
          ${
            visibleSensors.length
              ? `<div class="card-sensors">${visibleSensors
                  .map((sensor) => `<span class="card-sensor">${esc(localize(sensor.name))}</span>`)
                  .join("")}${extraSensors > 0 ? `<span class="card-sensor">+${extraSensors}</span>` : ""}</div>`
              : ""
          }
        </div>
      </a>`;
  }

  function faqItem(faq, showProducts, expanded = false) {
    const products = faq.products || [];
    const links =
      showProducts && products.length
        ? `<p class="faq-products">${esc(t("relatedProducts"))}:
            ${products
              .map(
                (product) =>
                  `<a href="product.html?slug=${encodeURIComponent(product.slug)}">${esc(localize(product.name))}</a>`
              )
              .join("")}
          </p>`
        : "";
    return `
      <details class="faq-item"${expanded ? " open" : ""}>
        <summary><span>${esc(localize(faq.question))}</span></summary>
        <div class="faq-answer"><p>${esc(localize(faq.answer))}</p>${links}</div>
      </details>`;
  }

  function renderProductGrid(products) {
    const grid = $("#product-grid");
    if (!grid) return;
    grid.innerHTML = products.length
      ? products.map((product, index) => productCard(product, index)).join("")
      : `<p class="empty">${esc(t("noProducts"))}</p>`;
    bindImageFallbacks(grid);
    observeReveals(grid);
  }

  function renderStatusTabs(products) {
    const container = $("#status-tabs");
    if (!container || !state.index) return;
    const labels = t("statusTabs");
    const tabs = [
      { status: "active", label: labels.active },
      { status: "discontinued", label: labels.discontinued },
    ];
    container.innerHTML = tabs
      .map((tab) => {
        const count = products.filter((product) => product.status === tab.status).length;
        return `<button type="button" class="status-tab" data-status="${tab.status}" aria-pressed="${tab.status === state.status}">${esc(tab.label)}<span class="status-count">${count}</span></button>`;
      })
      .join("");
  }

  function renderHome() {
    if (!state.index) return;
    setMeta(t("titleHome"), t("descHome"));
    // Temporarily hide Dany 2 from the product catalog.
    const products = (state.index.products || []).filter((product) => product.slug !== "dany-2");
    const visible = products.filter((product) => product.status === state.status);
    renderStatusTabs(products);
    renderProductGrid(visible);
  }

  function detailSection(id, title, body) {
    return `
      <section class="detail-section" id="${id}">
        <div class="container detail-grid">
          <div class="detail-head">
            <h2>${esc(title)}</h2>
          </div>
          <div class="detail-body">${body}</div>
        </div>
      </section>`;
  }

  function detailPanel(id, body) {
    return `
      <section class="detail-section detail-section-panel" id="${id}">
        <div class="detail-body">${body}</div>
      </section>`;
  }

  function specRowsHtml(specs, model) {
    return specs
      .map((spec) => {
        const override = Array.isArray(spec.model_values)
          ? spec.model_values.find((item) => item.model === model)
          : null;
        const value = override ? override.value : spec.value;
        return `
              <div class="spec-row">
                <dt>${esc(localize(spec.name))}</dt>
                <dd>${esc(value)}${spec.unit ? ` ${esc(spec.unit)}` : ""}</dd>
              </div>`;
      })
      .join("");
  }

  function renderSpecs(product, model) {
    const specs = (product.specs || []).filter((spec) => spec.group !== "logistics");
    if (!specs.length) return "";
    const groups = [];
    const byGroup = new Map();
    specs.forEach((spec) => {
      if (!byGroup.has(spec.group)) {
        byGroup.set(spec.group, []);
        groups.push(spec.group);
      }
      byGroup.get(spec.group).push(spec);
    });
    const body = `<div class="spec-groups">${groups
      .map(
        (group) => `
        <section class="spec-group">
          <h3>${esc(mapLabel(t("groupLabels"), group))}</h3>
          <dl>${specRowsHtml(byGroup.get(group), model)}</dl>
        </section>`
      )
      .join("")}</div>`;
    return detailSection("specs", t("specsTitle"), body);
  }

  function renderLogisticsSpecs(product, model) {
    const specs = (product.specs || []).filter((spec) => spec.group === "logistics");
    if (!specs.length) return "";
    return detailSection(
      "logistics",
      t("logisticsTitle"),
      `<dl class="spec-list">${specRowsHtml(specs, model)}</dl>`
    );
  }

  function sensorsForModel(product, model) {
    const overrides = product.model_sensors || {};
    return Object.prototype.hasOwnProperty.call(overrides, model)
      ? overrides[model]
      : product.sensors || [];
  }

  function assetsForModel(product, model) {
    const overrides = product.model_assets || {};
    return Object.prototype.hasOwnProperty.call(overrides, model)
      ? overrides[model]
      : product.assets || [];
  }

  function renderSensors(product, model) {
    const sensors = sensorsForModel(product, model);
    if (!sensors.length) return "";
    const rows = sensors
      .map((sensor) => {
        const range = sensor.range || {};
        const hasRange = range.min != null || range.max != null;
        const rangeText = hasRange
          ? `${range.min != null ? fmtNum(range.min) : t("noValue")} – ${
              range.max != null ? fmtNum(range.max) : t("noValue")
            }${sensor.unit ? ` ${sensor.unit}` : ""}`
          : t("noValue");
        return `<tr>
          <td data-label="${esc(t("sensorName"))}">${esc(localize(sensor.name))}</td>
          <td class="num" data-label="${esc(t("sensorRange"))}">${esc(rangeText)}</td>
          <td class="num" data-label="${esc(t("sensorAccuracy"))}">${esc(sensor.accuracy || t("noValue"))}</td>
        </tr>`;
      })
      .join("");
    const body = `
      <div class="table-wrap">
        <table class="sensor-table">
          <thead>
            <tr>
              <th>${esc(t("sensorName"))}</th>
              <th>${esc(t("sensorRange"))}</th>
              <th>${esc(t("sensorAccuracy"))}</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
    return detailSection("sensors", t("sensorsTitle"), body);
  }

  function renderDocuments(product) {
    const documents = (product.documents || []).filter((document) => document.available);
    if (!documents.length) return "";
    const rows = documents
      .map((document) => {
        const meta = [langLabel(document.lang), document.version, document.issued_on]
          .filter(Boolean)
          .join(" · ");
        return `
          <div class="doc-item">
            <span class="doc-type">${esc(mapLabel(t("docTypes"), document.type))}</span>
            <div>
              <p class="doc-title">${esc(localize(document.title))}</p>
              ${meta ? `<p class="doc-meta">${esc(meta)}</p>` : ""}
            </div>
            <a class="doc-link" href="${esc(document.path)}" download>${esc(t("download"))} ↓</a>
          </div>`;
      })
      .join("");
    return detailSection("documents", t("docsTitle"), `<div class="doc-list">${rows}</div>`);
  }

  function renderCompliance(product) {
    const records = (product.compliance || []).filter((record) => record.available);
    if (!records.length) return "";
    const today = new Date().toISOString().slice(0, 10);
    const statusBadge = (record) => {
      if (!record.valid_until) {
        return `<span class="compliance-badge is-valid">${esc(t("complianceLongTerm"))}</span>`;
      }
      const valid = record.valid_until >= today;
      return `<span class="compliance-badge ${valid ? "is-valid" : "is-expired"}">${esc(
        valid ? t("complianceValid") : t("complianceExpired")
      )}</span>`;
    };
    const metaFor = (record) =>
      [
        record.issuer,
        record.reference_no ? `${t("complianceRef")} ${record.reference_no}` : "",
        record.issued_on ? `${t("complianceIssued")} ${record.issued_on}` : "",
        record.valid_until ? `${t("complianceValidUntil")} ${record.valid_until}` : "",
      ]
        .filter(Boolean)
        .join(" · ");
    const item = (record, attachment = false) => {
      const note = attachment ? "" : localize(record.note);
      const attachments = (record.attachments || []).filter((entry) => entry.available);
      return `
        <li class="compliance-item${attachment ? " is-attachment" : ""}">
          <div class="compliance-body">
            <p class="compliance-title">${esc(localize(record.title))}</p>
            ${attachment ? "" : `<p class="compliance-meta">${esc(metaFor(record))}</p>`}
            ${note ? `<p class="compliance-note">${esc(note)}</p>` : ""}
          </div>
          <div class="compliance-side">
            ${attachment ? "" : statusBadge(record)}
            <a class="doc-link" href="${esc(record.path)}" download>${esc(t("download"))} ↓</a>
          </div>
          ${
            attachments.length
              ? `<details class="compliance-attachments">
                  <summary>${esc(t("complianceAttachments"))} (${attachments.length})</summary>
                  <ul class="compliance-sublist">${attachments.map((entry) => item(entry, true)).join("")}</ul>
                </details>`
              : ""
          }
        </li>`;
    };
    const list = (items) => `<ul class="compliance-list">${items.map((record) => item(record)).join("")}</ul>`;
    const marketGroups = ["CN", "EU", "NA", "JP", "KR", "GLOBAL"]
      .map((market) => {
        const items = records.filter(
          (record) => record.category === "certification" && record.market === market
        );
        if (!items.length) return "";
        return `<div class="compliance-market">
          <h4>${esc(mapLabel(t("marketLabels"), market))}<span>${items.length}</span></h4>
          ${list(items)}
        </div>`;
      })
      .join("");
    const calibration = records.filter((record) => record.category === "calibration");
    const transport = records.filter((record) => record.category === "transport");
    const groups = [];
    if (marketGroups) {
      groups.push({
        id: "certifications",
        title: t("complianceCertifications"),
        html: marketGroups,
      });
    }
    if (calibration.length) {
      groups.push({
        id: "calibration",
        title: t("complianceCalibration"),
        html: list(calibration),
      });
    }
    if (transport.length) {
      groups.push({
        id: "transport",
        title: t("complianceTransport"),
        html: list(transport),
      });
    }
    if (!groups.length) return "";
    if (groups.length === 1) return detailPanel("compliance", groups[0].html);
    return groups
      .map((group) => detailSection(`compliance-${group.id}`, group.title, group.html))
      .join("");
  }

  function productHeroImage(product) {
    return (
      assetsForModel(product, product.model).find(
        (asset) => asset.type === "image" && asset.available
      ) || null
    );
  }

  function renderAssets(product, model) {
    const assets = assetsForModel(product, model);
    const hero = productHeroImage(product);
    const images = assets.filter(
      (asset) =>
        asset.type === "image" &&
        asset.available &&
        (!hero || asset.path !== hero.path)
    );
    const others = assets.filter((asset) => asset.type !== "image" && asset.available);
    if (!images.length && !others.length) return "";
    const imageHtml = images.length
      ? `<div class="asset-grid">${images
          .map(
            (asset) => `
          <figure>
            <img src="${esc(asset.path)}" alt="${esc(localize(asset.title) || localize(product.name))}" loading="lazy" data-hide-on-error>
            ${localize(asset.title) ? `<figcaption>${esc(localize(asset.title))}</figcaption>` : ""}
          </figure>`
          )
          .join("")}</div>`
      : "";
    const links = others.length
      ? `<div class="asset-links">${others
          .map(
            (asset) =>
              `<a class="asset-link" href="${esc(asset.path)}" target="_blank" rel="noopener">${esc(
                mapLabel(t("assetTypes"), asset.type)
              )}${localize(asset.title) ? ` · ${esc(localize(asset.title))}` : ""} ↗</a>`
          )
          .join("")}</div>`
      : "";
    return detailSection("assets", t("assetsTitle"), imageHtml + links);
  }

  function groupFaqsByCategory(faqs) {
    const groups = [];
    const byCategory = new Map();
    faqs.forEach((faq) => {
      const key = faq.category || "other";
      if (!byCategory.has(key)) {
        const group = {
          key,
          title: faq.category
            ? localize(faq.category_name) || t("faqOtherCategory")
            : t("faqOtherCategory"),
          items: [],
        };
        byCategory.set(key, group);
        groups.push(group);
      }
      byCategory.get(key).items.push(faq);
    });
    return groups;
  }

  function renderProductFaqs(product) {
    const groups = groupFaqsByCategory(product.faqs || []);
    if (!groups.length) return "";
    const list = (items) =>
      `<div class="faq-list">${items.map((faq) => faqItem(faq, false)).join("")}</div>`;
    if (groups.length === 1) return detailPanel("faqs", list(groups[0].items));
    return groups
      .map((group) => detailSection(`faqs-${group.key}`, group.title, list(group.items)))
      .join("");
  }

  function renderBreadcrumb(product) {
    const breadcrumb = $("#breadcrumb");
    if (!breadcrumb) return;
    const items = [`<a href="index.html">${esc(t("navProducts"))}</a>`];
    items.push(`<span class="current">${esc(localize(product.name))}</span>`);
    breadcrumb.innerHTML = items.join('<span class="sep">/</span>');
  }

  function renderProductCapabilities(product, model) {
    return sensorsForModel(product, model).map((sensor) =>
      `<span class="product-capability">${esc(localize(sensor.name))}</span>`
    ).join("");
  }

  function renderProduct() {
    const product = state.product;
    if (!product) return;
    state.notFound = false;
    const root = $("#product-root");
    if (!root) return;
    setMeta(`${localize(product.name)} · Qingping`, localize(product.summary) || product.model);
    renderBreadcrumb(product);

    const hero = productHeroImage(product);
    const models =
      Array.isArray(product.models) && product.models.length
        ? product.models
        : [product.model];
    if (!models.includes(state.selectedModel)) state.selectedModel = models[0];
    const modelTabs =
      models.length > 1
        ? `<div class="container model-selector">
            <h2 class="model-selector-title" id="model-selector-title">${esc(t("modelTabsTitle"))}</h2>
            <div class="model-tabs" role="tablist" aria-labelledby="model-selector-title">
              ${models
                .map(
                  (model) =>
                    `<button type="button" class="model-tab" role="tab" data-model="${esc(model)}" aria-selected="${model === state.selectedModel}" tabindex="${model === state.selectedModel ? "0" : "-1"}">${esc(model)}</button>`
                )
                .join("")}
            </div>
          </div>`
        : "";
    const notice =
      product.status === "discontinued"
        ? t("discontinuedNotice")
        : product.status === "upcoming"
          ? t("upcomingNotice")
          : "";
    const facts = [];
    if (product.released_on) {
      facts.push(`<div class="fact"><dt>${esc(t("released"))}</dt><dd>${esc(product.released_on)}</dd></div>`);
    }
    if (product.discontinued_on) {
      facts.push(
        `<div class="fact"><dt>${esc(t("discontinuedOn"))}</dt><dd>${esc(product.discontinued_on)}</dd></div>`
      );
    }

    const sections = [
      { id: "specs", title: t("specsTitle"), html: renderSpecs(product, state.selectedModel) },
      { id: "sensors", title: t("sensorsTitle"), html: renderSensors(product, state.selectedModel) },
      { id: "logistics", title: t("logisticsTitle"), html: renderLogisticsSpecs(product, state.selectedModel) },
      { id: "documents", title: t("docsTitle"), html: renderDocuments(product) },
      { id: "assets", title: t("assetsTitle"), html: renderAssets(product, state.selectedModel) },
    ].filter((section) => section.html);
    const complianceHtml = renderCompliance(product);
    const faqsHtml = renderProductFaqs(product);
    const productTabItems = [
      { id: "info", label: t("productTabInfo") },
      ...(complianceHtml ? [{ id: "compliance", label: t("complianceTitle") }] : []),
      ...(faqsHtml ? [{ id: "faqs", label: t("faqProductTitle") }] : []),
    ];
    const hasProductTabs = productTabItems.length > 1;
    if (!hasProductTabs || !productTabItems.some((tab) => tab.id === state.productTab)) {
      state.productTab = "info";
    }
    const productTabs = hasProductTabs
      ? `<div class="container product-tabs" role="tablist" aria-label="${esc(t("productTabsLabel"))}">
          ${productTabItems
            .map(
              (tab) =>
                `<button type="button" class="product-tab" role="tab" data-product-tab="${tab.id}" aria-selected="${state.productTab === tab.id}" tabindex="${state.productTab === tab.id ? "0" : "-1"}">${esc(tab.label)}</button>`
            )
            .join("")}
        </div>`
      : "";

    root.innerHTML = `
      ${notice ? `<div class="container"><p class="notice">${esc(notice)}</p></div>` : ""}
      <section class="product-head">
        <div class="container product-hero ${hero ? "has-media" : ""}">
          <div class="product-hero-copy">
            ${
              product.status !== "active"
                ? `<div class="product-status-line">${statusBadge(product.status)}</div>`
                : ""
            }
            <div class="product-title-row">
              <h1 class="product-title">${esc(localize(product.name))}</h1>
              <span class="product-model"><span class="product-model-label">${esc(t("model"))}</span><span id="active-product-model">${esc(state.selectedModel)}</span></span>
            </div>
            <p class="product-summary">${esc(localize(product.summary))}</p>
            <div class="product-capabilities" id="product-capabilities">${renderProductCapabilities(product, state.selectedModel)}</div>
            ${facts.length ? `<dl class="facts">${facts.join("")}</dl>` : ""}
          </div>
          ${
            hero
              ? `<figure class="product-hero-media">
            <img src="${esc(hero.path)}" alt="${esc(localize(hero.title) || localize(product.name))}" data-hide-on-error>
          </figure>`
              : ""
          }
        </div>
      </section>
      ${productTabs}
      ${
        state.productTab === "compliance"
          ? complianceHtml
          : state.productTab === "faqs"
            ? faqsHtml
            : `${modelTabs}
      ${sections.map((section) => {
        const wrapId = section.id === "specs" ? "product-specs" : section.id === "sensors" ? "product-sensors" : section.id === "assets" ? "product-assets" : "";
        return wrapId ? `<div id="${wrapId}">${section.html}</div>` : section.html;
      }).join("")}`
      }`;

    bindImageFallbacks(root);
    observeReveals(root);

    $$(".product-tab", root).forEach((tab) => {
      tab.addEventListener("keydown", (event) => {
        const tabs = $$(".product-tab", root);
        const index = tabs.indexOf(tab);
        let next;
        if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        else return;
        event.preventDefault();
        tabs[next].focus();
        tabs[next].click();
      });
      tab.addEventListener("click", () => {
        const tabId = tab.dataset.productTab;
        if (tabId === state.productTab) return;
        state.productTab = tabId;
        const url = new URL(location.href);
        if (tabId === "info") url.searchParams.delete("tab");
        else url.searchParams.set("tab", tabId);
        history.replaceState(null, "", url);
        renderProduct();
        window.scrollTo({ top: 0, behavior: "auto" });
      });
    });

    $$(".model-tab", root).forEach((tab) => {
      tab.addEventListener("keydown", (event) => {
        const tabs = $$(".model-tab", root);
        const index = tabs.indexOf(tab);
        let next;
        if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        else return;
        event.preventDefault();
        tabs[next].focus();
        tabs[next].click();
      });
      tab.addEventListener("click", () => {
        state.selectedModel = tab.dataset.model;
        $$(".model-tab", root).forEach((item) => {
          item.setAttribute("aria-selected", String(item === tab));
          item.tabIndex = item === tab ? 0 : -1;
        });
        const activeModel = $("#active-product-model", root);
        if (activeModel) activeModel.textContent = state.selectedModel;
        const capabilities = $("#product-capabilities", root);
        if (capabilities) capabilities.innerHTML = renderProductCapabilities(product, state.selectedModel);
        const specsRoot = $("#product-specs", root);
        if (specsRoot) specsRoot.innerHTML = renderSpecs(product, state.selectedModel);
        const sensorsRoot = $("#product-sensors", root);
        if (sensorsRoot) sensorsRoot.innerHTML = renderSensors(product, state.selectedModel);
        const assetsRoot = $("#product-assets", root);
        if (assetsRoot) assetsRoot.innerHTML = renderAssets(product, state.selectedModel);
        bindImageFallbacks(root);
      });
    });
  }

  function renderNotFound() {
    state.notFound = true;
    const breadcrumb = $("#breadcrumb");
    if (breadcrumb) {
      breadcrumb.innerHTML = `<a href="index.html">${esc(t("navProducts"))}</a><span class="sep">/</span><span class="current">404</span>`;
    }
    const root = $("#product-root");
    if (!root) return;
    root.innerHTML = `
      <section class="page-hero">
        <div class="container">
          <p class="eyebrow">404</p>
          <h1>${esc(t("notFoundTitle"))}</h1>
          <p class="section-lede">${esc(t("notFoundBody"))}</p>
          <p class="page-actions"><a class="btn btn-primary" href="index.html#products">${esc(
            t("backToProducts")
          )}</a></p>
        </div>
      </section>`;
    setMeta(`${t("notFoundTitle")} · Qingping`, t("notFoundBody"));
  }

  const faqFamilies = [
    ["空气检测仪", "Air monitors", ["snow", "dany"]],
    ["温湿度计", "Thermometers & hygrometers", ["goose", "duck", "magpie"]],
    ["时钟与闹钟", "Clocks & alarms", ["dove", "chicken"]],
    ["传感器与网关", "Sensors & gateways", ["hodor", "parrot", "sparrow"]],
    ["商用设备", "Commercial devices", ["robb", "pheasant", "gecko", "frog", "swift"]],
    ["其他设备", "Other devices", []],
  ];

  function renderFaqPage() {
    if (!state.faqs) return;
    setMeta(t("titleFaq"), t("descFaq"));
    const list = $("#faq-list");
    if (!list) return;
    const faqs = state.faqs.faqs || [];
    const options = $("#device-options");
    const heading = $("#device-current");
    const groups = new Map();
    const general = { label: t("faqGeneral"), items: [] };
    for (const faq of faqs) {
      const products = faq.products || [];
      if (!products.length) general.items.push(faq);
      for (const product of products) {
        if (!groups.has(product.slug)) {
          groups.set(product.slug, { label: localize(product.name), items: [] });
        }
        groups.get(product.slug).items.push(faq);
      }
    }
    if (general.items.length) groups.set("", general);
    const toggle = $("#device-toggle");
    toggle.hidden = options.hidden = heading.hidden = !groups.size;
    if (!groups.size) {
      list.innerHTML = `<p class="empty">${esc(t("noFaqs"))}</p>`;
      return;
    }

    const products = new Map((state.index?.products || []).map((item) => [item.slug, item]));
    const families = faqFamilies.map(() => []);
    const deviceButton = (slug, group) => `
      <button type="button" data-device="${esc(slug)}" aria-controls="faq-list">
        <span>${esc(group.label)}</span><small>${group.items.length}</small>
      </button>`;
    const orderedSlugs = new Set([...products.keys(), ...groups.keys()]);
    for (const slug of orderedSlugs) {
      const group = groups.get(slug);
      if (!slug || !group) continue;
      const family = slug.split("-")[0];
      const index = faqFamilies.findIndex(([, , codes]) => codes.includes(family));
      const product = products.get(slug);
      if (family === "goose" || family === "duck") {
        group.label += " " + (product?.version || slug.split("-").pop());
        if (product?.model_parts?.custom === "L" || family === "duck") group.label += " Lite";
      }
      families[index < 0 ? families.length - 1 : index].push(slug);
    }

    const collapsed = new Set($$("details:not([open])", options).map((item) => item.dataset.family));
    options.innerHTML = families.map((slugs, index) => {
      if (!slugs.length) return "";
      const title = faqFamilies[index][state.lang === "en" ? 1 : 0];
      return `<details data-family="${index}" ${collapsed.has(String(index)) ? "" : "open"}>
        <summary>${esc(title)}</summary>
        ${slugs.map((slug) => deviceButton(slug, groups.get(slug))).join("")}
      </details>`;
    }).join("") + (general.items.length ? deviceButton("", general) : "");

    const showDevice = (slug) => {
      const group = groups.get(slug);
      const product = products.get(slug);
      options.dataset.device = slug;
      for (const button of $$("button", options)) {
        button.setAttribute("aria-pressed", String(button.dataset.device === slug));
      }
      heading.innerHTML = `
        ${product?.cover ? `<img src="${esc(product.cover)}" alt="" data-hide-on-error>` : ""}
        <div><h2>${esc(group.label)}</h2>
        ${product ? `<p>${esc(t("model"))} · ${esc(product.model)}</p>` : ""}</div>
        <button type="button" id="faq-toggle-all" aria-controls="faq-list">${esc(t("collapseAll"))}</button>`;
      bindImageFallbacks(heading);
      list.innerHTML = groupFaqsByCategory(group.items).map((category) => `
        <section class="faq-topic">
          ${category.key === "other" && !product ? "" : `<h3>${esc(category.title)}</h3>`}
          ${category.items.map((faq) => faqItem(faq, false, true)).join("")}
        </section>`).join("");
    };
    heading.onclick = (event) => {
      if (!event.target.closest("#faq-toggle-all")) return;
      const expand = Boolean(list.querySelector(".faq-item:not([open])"));
      for (const item of $$(".faq-item", list)) item.open = expand;
    };
    toggle.onclick = () => {
      toggle.setAttribute("aria-expanded", String(toggle.getAttribute("aria-expanded") !== "true"));
    };
    options.onclick = (event) => {
      const option = event.target.closest("button[data-device]");
      if (!option) return;
      if (options.dataset.device !== option.dataset.device) showDevice(option.dataset.device);
      toggle.setAttribute("aria-expanded", "false");
      heading.focus({ preventScroll: true });
      heading.scrollIntoView({ block: "start" });
    };
    showDevice(groups.has(options.dataset.device) ? options.dataset.device : families.flat()[0] || "");
  }

  async function initHome() {
    try {
      const index = await loadJSON("index.json");
      state.index = index;
      renderHome();
      observeReveals();
    } catch (error) {
      console.error(error);
      const grid = $("#product-grid");
      if (grid) grid.innerHTML = `<p class="empty">${esc(t("loadError"))}</p>`;
    }
  }

  async function initProduct() {
    const params = new URLSearchParams(location.search);
    const slug = params.get("slug");
    if (!slug) {
      renderNotFound();
      return;
    }
    const tabParam = params.get("tab");
    state.productTab = tabParam === "compliance" || tabParam === "faqs" ? tabParam : "info";
    try {
      const [product, index] = await Promise.all([
        loadJSON(`products/${encodeURIComponent(slug)}.json`),
        loadJSON("index.json").catch(() => null),
      ]);
      state.product = product;
      state.index = index;
      renderProduct();
    } catch (error) {
      console.error(error);
      renderNotFound();
    }
  }

  async function initFaqPage() {
    const list = $("#faq-list");
    list.addEventListener("toggle", () => {
      const button = $("#faq-toggle-all");
      const action = list.querySelector(".faq-item:not([open])") ? "expandAll" : "collapseAll";
      if (button && button.textContent !== t(action)) button.textContent = t(action);
    }, true);
    try {
      [state.faqs, state.index] = await Promise.all([
        loadJSON("faqs.json"),
        loadJSON("index.json").catch(() => null),
      ]);
      renderFaqPage();
    } catch (error) {
      console.error(error);
      const list = $("#faq-list");
      if (list) list.innerHTML = `<p class="empty">${esc(t("loadError"))}</p>`;
    }
  }

  function overviewGroups() {
    const groups = new Map();
    (state.overviewProducts || []).forEach(({ summary, product }) => {
      if (!state.showDiscontinued && product.status === "discontinued") return;
      const family = summary.code_name || summary.code || product.model;
      const models = [...new Set(product.models?.length ? product.models : [product.model])];
      if (!groups.has(family)) groups.set(family, { family, cover: summary.cover, products: [] });
      const group = groups.get(family);
      if (!group.cover && summary.cover) group.cover = summary.cover;
      group.products.push({ summary, product, models });
    });
    return [...groups.values()];
  }

  function renderModelOverview() {
    const root = $("#model-overview-root");
    if (!root || !state.overviewProducts) return;
    const groups = overviewGroups();
    const modelCount = groups.reduce((total, group) => total + group.products.reduce((sum, item) => sum + item.models.length, 0), 0);
    const counts = $("#overview-counts");
    if (counts) counts.innerHTML = `<strong>${groups.length}</strong> ${esc(t("overviewFamilies"))} · <strong>${modelCount}</strong> ${esc(t("overviewModels"))}`;
    if (!groups.length) {
      root.innerHTML = `<p class="empty">${esc(t("overviewEmpty"))}</p>`;
      return;
    }
    const comms = state.lang === "en"
      ? { W: "Wi-Fi", T: "Thread", C: "Cellular", S: "Sub-G", R: "LoRa", B: "Bluetooth", X: "Multi-communication" }
      : { W: "Wi-Fi", T: "Thread", C: "Cellular", S: "Sub-G", R: "LoRa", B: "蓝牙", X: "多种通信" };
    const colors = state.lang === "en"
      ? { W: "White", S: "Silver", B: "Black", U: "Blue", E: "Beige", G: "Green", Y: "Gray" }
      : { W: "白色", S: "银色", B: "黑色", U: "蓝色", E: "米色", G: "绿色", Y: "灰色" };
    const customs = state.lang === "en" ? { A: "Standard", M: "Mi Home", H: "Heating", L: "Lite" } : { A: "标准版", M: "米家版", H: "供热版", L: "Lite" };
    const specValue = (product, model, key) => {
      const spec = (product.specs || []).find((item) => item.key === key);
      return spec?.model_values?.find((item) => item.model === model)?.value ?? spec?.value ?? "";
    };
    const rows = groups.map((group) => {
      let firstInFamily = true;
      return group.products.map(({ summary, product, models }) => {
        const version = summary.version ?? product.model_parts?.version ?? "—";
        const versionLabel = group.family ? `${group.family} ${version}${summary.model_parts?.custom === "L" ? " Lite" : ""}` : `V${version}`;
        const imagesCell = `<th class="overview-family" scope="rowgroup" rowspan="${models.length}"><div class="overview-family-inner">${summary.cover ? `<img src="${esc(summary.cover)}" alt="${esc(versionLabel)}" loading="lazy">` : ""}<span>${esc(versionLabel)}</span></div></th>`;
        const nameContent = `<span>${esc(product.name?.["zh-Hans"] || "")}</span><span class="name-en">${esc(product.name?.en || "")}</span>`;
        const isFamilyStart = firstInFamily;
        firstInFamily = false;
        return models.map((model, i) => {
          const parts = /^QP?-[A-Z0-9]+-([1-9])-[ABCPFLM]?([WTCRSBX])([AMHL])([WSBUEGY])?$/.exec(model);
          const connection = parts ? comms[parts[2]] : specValue(product, model, "connection");
          const color = parts ? (parts[4] ? colors[parts[4]] : "") : specValue(product, model, "color");
          const customCode = product.model_customizations?.[model] || parts?.[3];
          const custom = customs[customCode] || specValue(product, model, "customization");
          const platform = specValue(product, model, "platforms");
          const rowClass = [
            i === 0 && isFamilyStart ? "overview-family-start" : "",
            product.status === "discontinued" ? "is-discontinued" : "",
          ].filter(Boolean).join(" ");
          return `<tr class="${rowClass}">
            ${i === 0 ? imagesCell : ""}
            <td data-label="${esc(t("overviewModel"))}"><a class="overview-model${parts ? "" : " is-legacy"}" href="product.html?slug=${encodeURIComponent(product.slug)}"><code>${esc(model)}</code></a></td>
            <td class="overview-name">${nameContent}</td>
            <td data-label="${esc(t("overviewConnection"))}">${esc(connection || t("noValue"))}</td>
            <td data-label="${esc(t("overviewColor"))}">${esc(color || t("noValue"))}</td>
            <td data-label="${esc(t("overviewPlatform"))}">${esc(platform || t("noValue"))}</td>
            <td data-label="${esc(t("overviewCustom"))}">${esc(custom || t("noValue"))}</td>
          </tr>`;
        }).join("");
    }).join("");
  }).join("");
    root.innerHTML = `<div class="overview-table-scroll" role="region" aria-label="${esc(t("overviewTitle"))}" tabindex="0"><table class="overview-table"><colgroup><col class="col-image"><col class="col-model"><col class="col-name"><col class="col-connection"><col class="col-color"><col class="col-platform"><col class="col-custom"></colgroup><caption class="sr-only">${esc(t("overviewLede"))}</caption><thead><tr>${["overviewProduct", "overviewModel", "overviewName", "overviewConnection", "overviewColor", "overviewPlatform", "overviewCustom"].map((key) => `<th scope="col">${esc(t(key))}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>`;
  }

  async function initModelOverview() {
    const discontinuedSwitch = $("#show-discontinued");
    if (discontinuedSwitch) {
      discontinuedSwitch.checked = state.showDiscontinued;
      discontinuedSwitch.addEventListener("change", () => {
        state.showDiscontinued = discontinuedSwitch.checked;
        renderModelOverview();
      });
    }
    try {
      state.index = await loadJSON("index.json");
      const entries = state.index.products.flatMap((summary) =>
        (summary.variants?.length ? summary.variants : [summary]).map((variant) => ({ summary, slug: variant.slug })));
      const unique = [...new Map(entries.map((entry) => [entry.slug, entry])).values()];
      state.overviewProducts = await Promise.all(unique.map(async ({ summary, slug }) => ({
        summary, product: await loadJSON(`products/${encodeURIComponent(slug)}.json`),
      })));
      renderModelOverview();
    } catch (error) {
      console.error(error);
      const root = $("#model-overview-root");
      if (root) root.innerHTML = `<p class="empty">${esc(t("loadError"))}</p>`;
    }
  }

  function refreshPage() {
    const page = document.body.dataset.page;
    if (page === "home") {
      if (state.index) renderHome();
    } else if (page === "product") {
      if (state.product) renderProduct();
      else if (state.notFound) renderNotFound();
    } else if (page === "overview") {
      renderModelOverview();
    } else if (page === "faqs") {
      renderFaqPage();
    }
  }

  function bindLanguageSwitch() {
    $$("[data-set-lang]").forEach((button) => {
      button.addEventListener("click", () => {
        const lang = button.dataset.setLang;
        if (lang === state.lang) return;
        state.lang = lang;
        try {
          localStorage.setItem(LANG_KEY, lang);
        } catch (error) {
          /* localStorage unavailable */
        }
        applyStaticI18n();
        setPageMeta();
        refreshPage();
      });
    });
  }

  function bindStatusTabs() {
    const container = $("#status-tabs");
    if (!container) return;
    container.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-status]");
      if (!button || button.dataset.status === state.status) return;
      state.status = button.dataset.status;
      renderHome();
    });
  }

  async function init() {
    applyStaticI18n();
    setPageMeta();
    bindLanguageSwitch();
    bindStatusTabs();
    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());
    const page = document.body.dataset.page;
    if (page === "home") await initHome();
    else if (page === "product") await initProduct();
    else if (page === "faqs") await initFaqPage();
    else if (page === "overview") await initModelOverview();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
