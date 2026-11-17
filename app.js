(() => {
  "use strict";

  const DATA_BASE = "dist/";
  const LANG_KEY = "qingping.catalog.lang";

  const STRINGS = {
    "zh-Hans": {
      htmlLang: "zh-Hans",
      titleHome: "产品资料 · 青萍 Qingping",
      titleProduct: "产品详情 · 青萍 Qingping",
      titleFaq: "常见问题 · 青萍 Qingping",
      descHome: "青萍产品资料库：产品规格、传感器参数、产品文档与常见问题。",
      descProduct: "青萍产品详情：规格、传感器参数、产品文档与常见问题。",
      descFaq: "青萍产品常见问题与解答。",
      skip: "跳到主要内容",
      navLabel: "主导航",
      navProducts: "产品",
      navFaq: "常见问题",
      langGroup: "语言",
      filterLabel: "分类筛选",
      slogan: "看见环境，让舒适有据可依。",
      productsEyebrow: "产品",
      productsTitle: "全系产品",
      productsLede: "包含在售与已停售产品，历史资料长期保留。",
      allCategories: "全部",
      countProducts: "共 {n} 款产品",
      countFaqs: "共 {n} 条常见问题",
      loading: "正在加载…",
      loadError: "数据加载失败，请确认已生成 dist/ 下的 JSON 文件。",
      noProducts: "该分类下暂无产品。",
      noFaqs: "暂无常见问题。",
      faqEyebrow: "支持",
      faqTitle: "常见问题",
      faqLede: "设备连接、使用与资料相关的问题。",
      viewAllFaqs: "查看全部问题",
      footerNote: "本页所有产品资料均为公开信息。",
      footerData: "公开数据 JSON",
      footerBrand: "青萍品牌规范",
      model: "型号",
      sku: "SKU",
      category: "分类",
      released: "上市时间",
      discontinuedOn: "停售时间",
      specsTitle: "产品规格",
      specsLede: "统一字段与单位，便于对比与引用。",
      sensorsTitle: "传感器参数",
      sensorsLede: "测量类型、量程、精度与分辨率。",
      sensorName: "传感器",
      sensorRange: "量程",
      sensorAccuracy: "精度",
      sensorResolution: "分辨率",
      docsTitle: "产品文档",
      docsLede: "说明书、数据表与认证文件。",
      download: "下载",
      filePending: "文件待补充",
      assetsTitle: "产品素材",
      assetsLede: "产品图片、视频与 3D 模型。",
      faqProductTitle: "相关问题",
      relatedTitle: "相关产品",
      relatedLede: "同系列、配件或后继产品。",
      discontinuedNotice: "该产品已停售，页面资料继续保留供查阅。",
      upcomingNotice: "该产品尚未上市，资料可能继续更新。",
      notFoundTitle: "未找到该产品",
      notFoundBody: "链接可能已失效，或产品尚未发布。",
      backToProducts: "返回产品列表",
      allFaqTitle: "全部问题",
      allFaqLede: "与青萍产品相关的问题与答案。",
      relatedProducts: "关联产品",
      viewProduct: "查看产品",
      noValue: "—",
      docTypes: { manual: "说明书", datasheet: "数据表", certification: "认证" },
      assetTypes: { image: "图片", video: "视频", model_3d: "3D 模型" },
      groupLabels: { general: "一般规格", power: "供电", connectivity: "连接", sensor: "传感" },
      relationLabels: {
        related: "相关产品",
        accessory: "配件",
        successor: "后继产品",
        predecessor: "前代产品",
      },
      langNames: { "zh-Hans": "简体中文", "zh-Hant": "繁體中文", en: "English", ja: "日本語", de: "德语" },
      statuses: { active: "在售", discontinued: "已停售", upcoming: "即将上市" },
    },
    en: {
      htmlLang: "en",
      titleHome: "Product Catalog · Qingping",
      titleProduct: "Product · Qingping",
      titleFaq: "FAQ · Qingping",
      descHome: "Qingping product catalog: specifications, sensor data, documentation and FAQs.",
      descProduct: "Qingping product details: specifications, sensor data, documentation and FAQs.",
      descFaq: "Frequently asked questions about Qingping products.",
      skip: "Skip to main content",
      navLabel: "Main navigation",
      navProducts: "Products",
      navFaq: "FAQ",
      langGroup: "Language",
      filterLabel: "Filter by category",
      slogan: "See your environment. Know your comfort.",
      productsEyebrow: "Products",
      productsTitle: "The full range",
      productsLede: "Current and discontinued products, with documentation kept available.",
      allCategories: "All",
      countProducts: "{n} products",
      countFaqs: "{n} FAQs",
      loading: "Loading…",
      loadError: "Could not load data. Make sure the JSON files in dist/ have been generated.",
      noProducts: "No products in this category.",
      noFaqs: "No FAQs available.",
      faqEyebrow: "Support",
      faqTitle: "Frequently asked questions",
      faqLede: "Setup, everyday use and documentation questions.",
      viewAllFaqs: "View all questions",
      footerNote: "All product information on this site is public.",
      footerData: "Public JSON",
      footerBrand: "Brand guidelines",
      model: "Model",
      sku: "SKU",
      category: "Category",
      released: "Released",
      discontinuedOn: "Discontinued",
      specsTitle: "Specifications",
      specsLede: "Consistent fields and units for comparison and reference.",
      sensorsTitle: "Sensors",
      sensorsLede: "Measurement types, ranges, accuracy and resolution.",
      sensorName: "Sensor",
      sensorRange: "Range",
      sensorAccuracy: "Accuracy",
      sensorResolution: "Resolution",
      docsTitle: "Documentation",
      docsLede: "Manuals, datasheets and certificates.",
      download: "Download",
      filePending: "File pending",
      assetsTitle: "Product assets",
      assetsLede: "Images, video and 3D models.",
      faqProductTitle: "Related questions",
      relatedTitle: "Related products",
      relatedLede: "Same series, accessories or successors.",
      discontinuedNotice: "This product has been discontinued. Its documentation remains available for reference.",
      upcomingNotice: "This product has not launched yet. Details may still change.",
      notFoundTitle: "Product not found",
      notFoundBody: "The link may be out of date, or the product has not been published.",
      backToProducts: "Back to products",
      allFaqTitle: "All questions",
      allFaqLede: "Questions and answers about Qingping products.",
      relatedProducts: "Related products",
      viewProduct: "View product",
      noValue: "—",
      docTypes: { manual: "Manual", datasheet: "Datasheet", certification: "Certificate" },
      assetTypes: { image: "Image", video: "Video", model_3d: "3D model" },
      groupLabels: { general: "General", power: "Power", connectivity: "Connectivity", sensor: "Sensing" },
      relationLabels: {
        related: "Related",
        accessory: "Accessory",
        successor: "Successor",
        predecessor: "Predecessor",
      },
      langNames: { "zh-Hans": "Simplified Chinese", "zh-Hant": "Traditional Chinese", en: "English", ja: "Japanese", de: "German" },
      statuses: { active: "On sale", discontinued: "Discontinued", upcoming: "Coming soon" },
    },
    "zh-Hant": {
      htmlLang: "zh-Hant",
      titleHome: "產品資料 · 青萍 Qingping",
      titleProduct: "產品詳情 · 青萍 Qingping",
      titleFaq: "常見問題 · 青萍 Qingping",
      descHome: "青萍產品資料庫：產品規格、感測器參數、產品文件與常見問題。",
      descProduct: "青萍產品詳情：規格、感測器參數、產品文件與常見問題。",
      descFaq: "青萍產品常見問題與解答。",
      skip: "跳至主要內容",
      navLabel: "主要導覽",
      navProducts: "產品",
      navFaq: "常見問題",
      langGroup: "語言",
      filterLabel: "分類篩選",
      slogan: "看見環境，讓舒適有據可依。",
      productsEyebrow: "產品",
      productsTitle: "全系列產品",
      productsLede: "包含在售與已停售產品，歷史資料長期保留。",
      allCategories: "全部",
      countProducts: "共 {n} 款產品",
      countFaqs: "共 {n} 條常見問題",
      loading: "正在載入…",
      loadError: "資料載入失敗，請確認已產生 dist/ 下的 JSON 檔案。",
      noProducts: "此分類下暫無產品。",
      noFaqs: "暫無常見問題。",
      faqEyebrow: "支援",
      faqTitle: "常見問題",
      faqLede: "裝置連線、使用與資料相關的問題。",
      viewAllFaqs: "查看全部問題",
      footerNote: "本頁所有產品資料均為公開資訊。",
      footerData: "公開資料 JSON",
      footerBrand: "青萍品牌規範",
      model: "型號",
      sku: "SKU",
      category: "分類",
      released: "上市時間",
      discontinuedOn: "停售時間",
      specsTitle: "產品規格",
      specsLede: "統一欄位與單位，便於比較與引用。",
      sensorsTitle: "感測器參數",
      sensorsLede: "測量類型、量程、精度與解析度。",
      sensorName: "感測器",
      sensorRange: "量程",
      sensorAccuracy: "精度",
      sensorResolution: "解析度",
      docsTitle: "產品文件",
      docsLede: "說明書、資料表與認證文件。",
      download: "下載",
      filePending: "檔案待補充",
      assetsTitle: "產品素材",
      assetsLede: "產品圖片、影片與 3D 模型。",
      faqProductTitle: "相關問題",
      relatedTitle: "相關產品",
      relatedLede: "同系列、配件或後繼產品。",
      discontinuedNotice: "該產品已停售，頁面資料繼續保留供查閱。",
      upcomingNotice: "該產品尚未上市，資料可能繼續更新。",
      notFoundTitle: "找不到該產品",
      notFoundBody: "連結可能已失效，或產品尚未發布。",
      backToProducts: "返回產品列表",
      allFaqTitle: "全部問題",
      allFaqLede: "與青萍產品相關的問題與答案。",
      relatedProducts: "關聯產品",
      viewProduct: "查看產品",
      noValue: "—",
      docTypes: { manual: "說明書", datasheet: "資料表", certification: "認證" },
      assetTypes: { image: "圖片", video: "影片", model_3d: "3D 模型" },
      groupLabels: { general: "一般規格", power: "供電", connectivity: "連線", sensor: "感測" },
      relationLabels: {
        related: "相關產品",
        accessory: "配件",
        successor: "後繼產品",
        predecessor: "前代產品",
      },
      langNames: { "zh-Hans": "簡體中文", "zh-Hant": "繁體中文", en: "English", ja: "日本語", de: "德語" },
      statuses: { active: "在售", discontinued: "已停售", upcoming: "即將上市" },
    },
    ja: {
      htmlLang: "ja",
      titleHome: "製品情報 · Qingping",
      titleProduct: "製品詳細 · Qingping",
      titleFaq: "よくある質問 · Qingping",
      descHome: "Qingping の製品情報：仕様、センサー、ドキュメント、よくある質問。",
      descProduct: "Qingping 製品の詳細：仕様、センサー、ドキュメント、よくある質問。",
      descFaq: "Qingping 製品に関するよくある質問と回答。",
      skip: "メインコンテンツへスキップ",
      navLabel: "メインナビゲーション",
      navProducts: "製品",
      navFaq: "よくある質問",
      langGroup: "言語",
      filterLabel: "カテゴリーで絞り込む",
      slogan: "環境を見て、快適さを確かなものに。",
      productsEyebrow: "製品",
      productsTitle: "製品ラインナップ",
      productsLede: "販売中および販売終了製品を掲載し、資料は長期保存しています。",
      allCategories: "すべて",
      countProducts: "全 {n} 製品",
      countFaqs: "全 {n} 件のよくある質問",
      loading: "読み込み中…",
      loadError: "データを読み込めませんでした。dist/ の JSON が生成されているか確認してください。",
      noProducts: "このカテゴリーに製品はありません。",
      noFaqs: "よくある質問はありません。",
      faqEyebrow: "サポート",
      faqTitle: "よくある質問",
      faqLede: "接続、使い方、資料に関する質問。",
      viewAllFaqs: "すべての質問を見る",
      footerNote: "本ページの製品情報はすべて公開情報です。",
      footerData: "公開 JSON",
      footerBrand: "ブランドガイドライン",
      model: "型番",
      sku: "SKU",
      category: "カテゴリー",
      released: "発売日",
      discontinuedOn: "販売終了日",
      specsTitle: "製品仕様",
      specsLede: "統一された項目と単位で、比較と引用が容易です。",
      sensorsTitle: "センサー仕様",
      sensorsLede: "測定項目、測定範囲、精度、分解能。",
      sensorName: "センサー",
      sensorRange: "測定範囲",
      sensorAccuracy: "精度",
      sensorResolution: "分解能",
      docsTitle: "ドキュメント",
      docsLede: "取扱説明書、データシート、認証資料。",
      download: "ダウンロード",
      filePending: "ファイル準備中",
      assetsTitle: "製品素材",
      assetsLede: "製品画像、動画、3D モデル。",
      faqProductTitle: "関連する質問",
      relatedTitle: "関連製品",
      relatedLede: "同シリーズ、アクセサリー、後継製品。",
      discontinuedNotice: "この製品は販売終了しました。資料は引き続き閲覧できます。",
      upcomingNotice: "この製品は未発売です。情報は変更される場合があります。",
      notFoundTitle: "製品が見つかりません",
      notFoundBody: "リンクが無効か、製品が未公開の可能性があります。",
      backToProducts: "製品一覧へ戻る",
      allFaqTitle: "すべての質問",
      allFaqLede: "Qingping 製品に関する質問と回答。",
      relatedProducts: "関連製品",
      viewProduct: "製品を見る",
      noValue: "—",
      docTypes: { manual: "取扱説明書", datasheet: "データシート", certification: "認証" },
      assetTypes: { image: "画像", video: "動画", model_3d: "3D モデル" },
      groupLabels: { general: "一般仕様", power: "電源", connectivity: "接続", sensor: "センサー" },
      relationLabels: {
        related: "関連製品",
        accessory: "アクセサリー",
        successor: "後継製品",
        predecessor: "前世代製品",
      },
      langNames: { "zh-Hans": "簡体字中国語", "zh-Hant": "繁体字中国語", en: "英語", ja: "日本語", de: "ドイツ語" },
      statuses: { active: "販売中", discontinued: "販売終了", upcoming: "発売予定" },
    },
  };

  const LOCALE_FALLBACK = {
    "zh-Hans": [],
    "zh-Hant": ["zh-Hans"],
    en: ["zh-Hans"],
    ja: ["en", "zh-Hans"],
  };

  const state = {
    lang: initialLang(),
    index: null,
    faqs: null,
    product: null,
    category: "all",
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
    if (preferred.startsWith("zh")) {
      return /(hant|tw|hk|mo)/.test(preferred) ? "zh-Hant" : "zh-Hans";
    }
    if (preferred.startsWith("ja")) return "ja";
    return "en";
  }

  function t(key) {
    const value = STRINGS[state.lang] ? STRINGS[state.lang][key] : undefined;
    return value === undefined ? STRINGS["zh-Hans"][key] || key : value;
  }

  function tf(key, vars = {}) {
    return t(key).replace(/\{(\w+)\}/g, (match, name) =>
      Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match
    );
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

  async function loadJSON(path) {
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
  }

  function applyStaticI18n() {
    document.documentElement.lang = t("htmlLang");
    $$("[data-i18n]").forEach((element) => {
      element.textContent = t(element.dataset.i18n);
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
    const category = product.category ? localize(product.category.name) : "";
    const sensors = product.sensors || [];
    const visibleSensors = sensors.slice(0, 4);
    const extraSensors = sensors.length - visibleSensors.length;
    const hasCover = Boolean(product.cover);
    return `
      <a class="product-card reveal" style="--delay:${index * 50}ms" href="product.html?slug=${encodeURIComponent(product.slug)}">
        <div class="card-visual ${product.status === "discontinued" ? "is-discontinued" : ""} ${hasCover ? "has-cover" : ""}">
          ${hasCover ? `<img class="card-cover" src="${esc(product.cover)}" alt="" data-hide-on-error>` : ""}
          <div class="card-top">
            <span class="card-category">${esc(category)}</span>
            ${statusBadge(product.status)}
          </div>
          <img class="card-mark" src="assets/brand/qingping-q-white.svg" alt="" aria-hidden="true">
          <div class="card-bottom">
            <span class="card-model">${esc(product.model)}</span>
          </div>
        </div>
        <div class="card-body">
          <h3 class="card-title">${esc(localize(product.name))}</h3>
          <p class="card-sub">${esc(product.model)}${product.sku ? ` · ${esc(product.sku)}` : ""}</p>
          <p class="card-summary">${esc(localize(product.summary))}</p>
          ${
            visibleSensors.length
              ? `<div class="card-sensors">${visibleSensors
                  .map((sensor) => `<span class="card-sensor">${esc(localize(sensor.name))}</span>`)
                  .join("")}${extraSensors > 0 ? `<span class="card-sensor">+${extraSensors}</span>` : ""}</div>`
              : ""
          }
          <span class="card-arrow">${esc(t("viewProduct"))} →</span>
        </div>
      </a>`;
  }

  function faqItem(faq, showProducts) {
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
      <details class="faq-item">
        <summary><span>${esc(localize(faq.question))}</span></summary>
        <div class="faq-answer"><p>${esc(localize(faq.answer))}</p>${links}</div>
      </details>`;
  }

  function renderFilters() {
    const container = $("#category-filters");
    if (!container || !state.index) return;
    const products = state.index.products || [];
    const options = [
      { slug: "all", name: t("allCategories"), count: products.length },
      ...(state.index.categories || []).map((category) => ({
        slug: category.slug,
        name: localize(category.name),
        count: products.filter(
          (product) => product.category && product.category.slug === category.slug
        ).length,
      })),
    ];
    container.innerHTML = options
      .map(
        (option) => `
        <button type="button" class="filter" data-category="${esc(option.slug)}"
          aria-pressed="${option.slug === state.category}">
          ${esc(option.name)}<span class="filter-count">${option.count}</span>
        </button>`
      )
      .join("");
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

  function renderFaqPreview() {
    const container = $("#faq-preview");
    if (!container || !state.faqs) return;
    const faqs = (state.faqs.faqs || []).slice(0, 3);
    container.innerHTML = faqs.length
      ? faqs.map((faq) => faqItem(faq, false)).join("")
      : `<p class="empty">${esc(t("noFaqs"))}</p>`;
  }

  function renderHome() {
    if (!state.index) return;
    setMeta(t("titleHome"), t("descHome"));
    const products = state.index.products || [];
    const filtered =
      state.category === "all"
        ? products
        : products.filter(
            (product) => product.category && product.category.slug === state.category
          );
    const meta = $("#catalog-meta");
    if (meta) {
      const faqCount =
        state.index.counts && state.index.counts.faqs != null
          ? state.index.counts.faqs
          : state.faqs
            ? (state.faqs.faqs || []).length
            : 0;
      meta.textContent = `${tf("countProducts", { n: products.length })} · ${tf("countFaqs", { n: faqCount })}`;
    }
    renderFilters();
    renderProductGrid(filtered);
    renderFaqPreview();
  }

  function detailSection(id, title, lede, body) {
    return `
      <section class="detail-section" id="${id}">
        <div class="container">
          <div class="detail-head">
            <h2>${esc(title)}</h2>
            ${lede ? `<p>${esc(lede)}</p>` : ""}
          </div>
          ${body}
        </div>
      </section>`;
  }

  function renderSpecs(product) {
    const specs = product.specs || [];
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
          <dl>
            ${byGroup
              .get(group)
              .map(
                (spec) => `
              <div class="spec-row">
                <dt>${esc(localize(spec.name))}</dt>
                <dd>${esc(spec.value)}${spec.unit ? ` ${esc(spec.unit)}` : ""}</dd>
              </div>`
              )
              .join("")}
          </dl>
        </section>`
      )
      .join("")}</div>`;
    return detailSection("specs", t("specsTitle"), t("specsLede"), body);
  }

  function renderSensors(product) {
    const sensors = product.sensors || [];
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
        const resolution = sensor.resolution
          ? `${sensor.resolution}${sensor.unit ? ` ${sensor.unit}` : ""}`
          : t("noValue");
        return `<tr>
          <td>${esc(localize(sensor.name))}</td>
          <td class="num">${esc(rangeText)}</td>
          <td class="num">${esc(sensor.accuracy || t("noValue"))}</td>
          <td class="num">${esc(resolution)}</td>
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
              <th>${esc(t("sensorResolution"))}</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
    return detailSection("sensors", t("sensorsTitle"), t("sensorsLede"), body);
  }

  function renderDocuments(product) {
    const documents = product.documents || [];
    if (!documents.length) return "";
    const rows = documents
      .map((document) => {
        const meta = [langLabel(document.lang), document.version, document.issued_on]
          .filter(Boolean)
          .join(" · ");
        const action = document.available
          ? `<a class="doc-link" href="${esc(document.path)}" download>${esc(t("download"))} ↓</a>`
          : `<span class="doc-link is-disabled">${esc(t("filePending"))}</span>`;
        return `
          <div class="doc-item">
            <span class="doc-type">${esc(mapLabel(t("docTypes"), document.type))}</span>
            <div>
              <p class="doc-title">${esc(localize(document.title))}</p>
              ${meta ? `<p class="doc-meta">${esc(meta)}</p>` : ""}
            </div>
            ${action}
          </div>`;
      })
      .join("");
    return detailSection("documents", t("docsTitle"), t("docsLede"), `<div class="doc-list">${rows}</div>`);
  }

  function renderAssets(product) {
    const assets = product.assets || [];
    const images = assets.filter((asset) => asset.type === "image" && asset.available);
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
    return detailSection("assets", t("assetsTitle"), t("assetsLede"), imageHtml + links);
  }

  function renderProductFaqs(product) {
    const faqs = product.faqs || [];
    if (!faqs.length) return "";
    return detailSection(
      "faqs",
      t("faqProductTitle"),
      "",
      `<div class="faq-list">${faqs.map((faq) => faqItem(faq, false)).join("")}</div>`
    );
  }

  function renderRelated(product) {
    const related = product.related_products || [];
    if (!related.length) return "";
    const cards = related
      .map(
        (item) => `
      <a class="related-card" href="product.html?slug=${encodeURIComponent(item.slug)}">
        <span class="related-relation">${esc(mapLabel(t("relationLabels"), item.relation))}</span>
        <span class="related-name">${esc(localize(item.name))}</span>
        <span class="related-meta">${esc(statusLabel(item.status))}</span>
      </a>`
      )
      .join("");
    return detailSection("related", t("relatedTitle"), t("relatedLede"), `<div class="related-grid">${cards}</div>`);
  }

  function renderBreadcrumb(product) {
    const breadcrumb = $("#breadcrumb");
    if (!breadcrumb) return;
    const items = [`<a href="index.html">${esc(t("navProducts"))}</a>`];
    if (product.category) {
      items.push(
        `<a href="index.html?category=${encodeURIComponent(product.category.slug)}#products">${esc(
          localize(product.category.name)
        )}</a>`
      );
    }
    items.push(`<span class="current">${esc(localize(product.name))}</span>`);
    breadcrumb.innerHTML = items.join('<span class="sep">/</span>');
  }

  function renderProduct() {
    const product = state.product;
    if (!product) return;
    state.notFound = false;
    const root = $("#product-root");
    if (!root) return;
    setMeta(`${localize(product.name)} · Qingping`, localize(product.summary) || product.model);
    renderBreadcrumb(product);

    const sensors = product.sensors || [];
    const notice =
      product.status === "discontinued"
        ? t("discontinuedNotice")
        : product.status === "upcoming"
          ? t("upcomingNotice")
          : "";
    const facts = [
      `<div class="fact"><dt>${esc(t("model"))}</dt><dd>${esc(product.model)}</dd></div>`,
    ];
    if (product.sku) {
      facts.push(`<div class="fact"><dt>${esc(t("sku"))}</dt><dd>${esc(product.sku)}</dd></div>`);
    }
    if (product.category) {
      facts.push(
        `<div class="fact"><dt>${esc(t("category"))}</dt><dd><a href="index.html?category=${encodeURIComponent(
          product.category.slug
        )}#products">${esc(localize(product.category.name))}</a></dd></div>`
      );
    }
    if (product.released_on) {
      facts.push(`<div class="fact"><dt>${esc(t("released"))}</dt><dd>${esc(product.released_on)}</dd></div>`);
    }
    if (product.discontinued_on) {
      facts.push(
        `<div class="fact"><dt>${esc(t("discontinuedOn"))}</dt><dd>${esc(product.discontinued_on)}</dd></div>`
      );
    }

    root.innerHTML = `
      ${notice ? `<div class="container"><p class="notice">${esc(notice)}</p></div>` : ""}
      <section class="product-head">
        <div class="container">
          <div class="product-status-line">
            ${statusBadge(product.status)}
            <span class="product-model">${esc(product.model)}</span>
          </div>
          <h1 class="product-title">${esc(localize(product.name))}</h1>
          <p class="product-summary">${esc(localize(product.summary))}</p>
          ${localize(product.description) ? `<p class="product-description">${esc(localize(product.description))}</p>` : ""}
          ${
            sensors.length
              ? `<div class="product-tags">${sensors
                  .map((sensor) => `<span>${esc(localize(sensor.name))}</span>`)
                  .join("")}</div>`
              : ""
          }
          <dl class="facts">${facts.join("")}</dl>
          <div class="product-actions">
            ${
              (product.documents || []).length
                ? `<a class="btn btn-primary" href="#documents">${esc(t("docsTitle"))}</a>`
                : ""
            }
            <a class="btn-link" href="index.html#products">${esc(t("backToProducts"))}</a>
          </div>
        </div>
      </section>
      ${renderSpecs(product)}
      ${renderSensors(product)}
      ${renderDocuments(product)}
      ${renderAssets(product)}
      ${renderProductFaqs(product)}
      ${renderRelated(product)}`;

    bindImageFallbacks(root);
    observeReveals(root);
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

  function renderFaqPage() {
    if (!state.faqs) return;
    setMeta(t("titleFaq"), t("descFaq"));
    const list = $("#faq-list");
    if (!list) return;
    const faqs = state.faqs.faqs || [];
    list.innerHTML = faqs.length
      ? faqs.map((faq) => faqItem(faq, true)).join("")
      : `<p class="empty">${esc(t("noFaqs"))}</p>`;
  }

  async function initHome() {
    const requested = new URLSearchParams(location.search).get("category");
    try {
      const [index, faqs] = await Promise.all([loadJSON("index.json"), loadJSON("faqs.json")]);
      state.index = index;
      state.faqs = faqs;
      if (requested && (index.categories || []).some((category) => category.slug === requested)) {
        state.category = requested;
      }
      renderHome();
      observeReveals();
    } catch (error) {
      console.error(error);
      const grid = $("#product-grid");
      if (grid) grid.innerHTML = `<p class="empty">${esc(t("loadError"))}</p>`;
      const preview = $("#faq-preview");
      if (preview) preview.innerHTML = `<p class="empty">${esc(t("loadError"))}</p>`;
    }
  }

  async function initProduct() {
    const slug = new URLSearchParams(location.search).get("slug");
    if (!slug) {
      renderNotFound();
      return;
    }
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
    try {
      state.faqs = await loadJSON("faqs.json");
      renderFaqPage();
    } catch (error) {
      console.error(error);
      const list = $("#faq-list");
      if (list) list.innerHTML = `<p class="empty">${esc(t("loadError"))}</p>`;
    }
  }

  function refreshPage() {
    const page = document.body.dataset.page;
    if (page === "home") {
      if (state.index) renderHome();
    } else if (page === "product") {
      if (state.product) renderProduct();
      else if (state.notFound) renderNotFound();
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

  function bindFilters() {
    const container = $("#category-filters");
    if (!container) return;
    container.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-category]");
      if (!button) return;
      const category = button.dataset.category;
      if (category === state.category) return;
      state.category = category;
      const products = state.index ? state.index.products || [] : [];
      const filtered =
        category === "all"
          ? products
          : products.filter(
              (product) => product.category && product.category.slug === category
            );
      renderFilters();
      renderProductGrid(filtered);
    });
  }

  async function init() {
    applyStaticI18n();
    setPageMeta();
    bindLanguageSwitch();
    bindFilters();
    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());
    const page = document.body.dataset.page;
    if (page === "home") await initHome();
    else if (page === "product") await initProduct();
    else if (page === "faqs") await initFaqPage();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
