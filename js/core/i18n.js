"use strict";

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

function bindLanguageSwitch(refreshPage) {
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
