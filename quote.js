const STORAGE_KEY = "qingcatalog.quote.v1";

const MODELS = [
  { code: "CGS2", zh: "青萍空气检测仪 2", en: "Air Monitor 2" },
  { code: "CGDN1", zh: "空气检测仪Lite", en: "Air Monitor Lite" },
  { code: "CGR1W", zh: "青萍室内环境监测仪", en: "Indoor Environment Monitor" },
  { code: "CGR1PW", zh: "青萍室内环境监测仪", en: "Indoor Environment Monitor" },
  { code: "CGG3", zh: "青萍温湿度计", en: "Qingping Temp & RH Monitor" },
  { code: "CGG3T", zh: "青萍温湿度计 T", en: "Temp & RH Monitor T" },
  { code: "CGDK3", zh: "青萍温湿度计", en: "Temp & RH Monitor" },
  { code: "CGP22W", zh: "青萍温湿度计 Pro S", en: "Temp & RH Monitor Pro S" },
  { code: "CGP23W", zh: "青萍温湿度计 Pro S", en: "Temp & RH Monitor Pro S" },
  { code: "CGP22N", zh: "青萍温湿度计 Pro S", en: "Temp & RH Monitor Pro S" },
  { code: "CGP22C", zh: "青萍二氧化碳温湿度计", en: "CO₂ & Temp & RH Monitor" },
  { code: "CGM1", zh: "LEE GUITARS 温湿度计", en: "LEE GUITARS Thermo-Hygrometer" },
  { code: "CGF2W", zh: "青萍商用多功能检测仪", en: "Multi-Role Monitor Pro" },
  { code: "CGF2C", zh: "青萍商用多功能检测仪", en: "Multi-Role Monitor Pro" },
  { code: "CGD1", zh: "青萍蓝牙闹钟", en: "Bluetooth Alarm Clock" },
  { code: "CGGK1", zh: "青萍插座温度计", en: "Wall Socket Thermometer" },
  { code: "CGSW1D", zh: "青萍墙壁开关式温度计", en: "Wall-Switch Thermometer" },
  { code: "CGSPR1-1", zh: "青萍蓝牙网关", en: "Bluetooth Gateway" },
];

const SEED_VERSION = 1;
const USD_SEED_VERSION = 2;
const PRICE_SEED = {
  CGG3: { tiers: ["1–199", "200–2,999", "3,000–9,999", "10,000+"], prices: ["79", "72", "68", "65"], retail: "99" },
  CGG3T: { tiers: ["1–199", "200–1,999", "2,000–9,999", "10,000+"], prices: ["139", "125", "120", "115"], retail: "199" },
  CGDK3: { tiers: ["1–299", "300–1,999", "2,000–9,999", "10,000+"], prices: ["55", "43", "40", "37"], retail: "69" },
  CGM1: { tiers: ["1–119", "120–499", "500–2,999", "3,000+"], prices: ["149", "120", "110", "100"], retail: "199" },
  CGP22W: { tiers: ["1–179", "180–2,999", "3,000–19,999", "20,000+"], prices: ["165", "150", "135", "125"], retail: "239" },
  CGP23W: { tiers: ["1–179", "180–2,999", "3,000–19,999", "20,000+"], prices: ["205", "190", "175", "165"], retail: "269" },
  CGP22N: { tiers: ["1–179", "180–2,999", "3,000–19,999", "20,000+"], prices: ["195", "175", "160", "150"], retail: "269" },
  CGP22C: { tiers: ["1–179", "180–499", "500–9,999", "10,000+"], prices: ["280", "259", "245", "230"], retail: "399" },
  CGS2: { tiers: ["1–59", "60–999", "1,000–2,999", "3,000+"], prices: ["720", "670", "660", "640"], retail: "999" },
  "CGSPR1-1": { tiers: ["1–199", "200–2,999", "3,000–9,999", "10,000+"], prices: ["52", "47", "45", "42"], retail: "69" },
  CGD1: { tiers: ["1–299", "300–999", "1,000–4,999", "5,000+"], prices: ["72", "59", "58", "57"], retail: "99" },
  CGDN1: { tiers: ["1–99", "100–999", "1,000–1,999", "2,000+"], prices: ["420", "395", "385", "370"], retail: "499" },
  CGF2W: { tiers: ["1–119", "120–2,999", "3,000–9,999", "10,000+"], prices: ["249", "220", "200", "190"], retail: "299" },
  CGF2C: { tiers: ["1–119", "120–2,999", "3,000–9,999", "10,000+"], prices: ["299", "270", "250", "240"], retail: "399" },
  CGGK1: { tiers: ["1–199", "200–1,999", "2,000–9,999", "10,000+"], prices: ["195", "155", "145", "135"], retail: "299" },
  CGR1W: { tiers: ["1–99", "100–999", "1,000–2,999", "3,000+"], prices: ["1400", "1350", "1250", "1150"], retail: "1899" },
  CGR1PW: { tiers: ["1–99", "100–999", "1,000–2,999", "3,000+"], prices: ["1500", "1400", "1300", "1200"], retail: "1999" },
  CGSW1D: { tiers: ["1–199", "200–1,999", "2,000–9,999", "10,000+"], prices: ["245", "195", "155", "125"], retail: "269" },
};

// 美元报价来自 Price List.xlsx 的「单价(美元)」列，无美元报价的型号不列入英文报价单
const USD_PRICE_SEED = {
  CGG3: ["13", "11", "10.5", "10"],
  CGG3T: ["21", "19", "18", "17.5"],
  CGDK3: ["7.5", "6.7", "6.3", "6"],
  CGP22W: ["28", "23.5", "21", "19.5"],
  CGP23W: ["35", "30", "27", "26"],
  CGP22C: ["46", "40", "35", "32"],
  CGS2: ["119", "105", "100", "96"],
  CGD1: ["10", "9.5", "9.2", "8.8"],
  CGDN1: ["62", "58", "57", "55"],
  CGR1W: ["180", "170", "145", "100"],
  CGR1PW: ["200", "180", "160", "130"],
};

const STRINGS = {
  zh: {
    docTitle: "产品报价单 · 青萍",
    back: "← 产品目录",
    hint: "中文版以人民币报价，English 版以美元报价。价格自动保存在本机浏览器；点击「导出 PDF」即可直接下载。",
    reset: "清空价格",
    print: "导出 PDF",
    exporting: "正在生成 PDF…",
    pdfFileName: "青萍产品报价单",
    exportError: "PDF 生成失败，请重试。",
    resetConfirm: "确定清空中英文两套价格吗？只清除价格数据。",
    title: "产品报价单",
    subtitle: "Product Quotation",
    sloganPrimary: "看见环境。",
    sloganSecondary: "See your environment.",
    date: "日期",
    currency: "币种",
    modelName: "型号 / 产品名称",
    product: "产品",
    quantityTier: "数量阶梯",
    price: "单价",
    retailPrice: "零售价",
    platform: "支持平台",
    certification: "认证",
    logistics: "物流规格",
    tier: "阶梯",
    shippingLabel: "运费",
    shippingText: "国内运费由供方承担，报价已含运费。",
    invoiceLabel: "发票",
    invoiceText: "提供增值税专用发票，报价已含 13% 增值税。",
    paymentLabel: "付款方式",
    paymentText: "先款后货。",
    statementTitle: "声明",
    statement: [
      "本报价单所列数量为单次提货数量，报价以人民币计价。",
      "定制费用另行约定。",
      "采购合同签订前，报价及条款可协商。",
    ],
    footLeft: "青萍 Qingping · qingping.co",
    footRight: "本报价单由青萍产品目录生成",
    currencyCode: "CNY",
    currencySymbol: "¥",
    sellerPhoneLabel: "电话",
    sellerPhone: "010-8476 6899 / +86 189 1187 7866",
    emailLabel: "邮箱",
    sellerEmail: "sales@qingping.co",
    datePlaceholder: "YYYY-MM-DD",
    defaultTiers: ["1–49", "50–199", "200–499", "500+"],
  },
  en: {
    docTitle: "International Quotation · Qingping",
    back: "← Product catalog",
    hint: "Chinese quotes use CNY; English quotes use USD. Prices are saved in this browser. Click “Export PDF” to download directly.",
    reset: "Clear prices",
    print: "Export PDF",
    exporting: "Generating PDF…",
    pdfFileName: "Qingping-International-Quotation",
    exportError: "PDF generation failed. Please try again.",
    resetConfirm: "Clear the price data for both Chinese and English? Only prices will be cleared.",
    title: "International Quotation",
    subtitle: "国际产品报价单",
    sloganPrimary: "See your environment.",
    sloganSecondary: "看见环境。",
    date: "Date",
    currency: "Currency",
    modelName: "Model / Name",
    product: "Product",
    quantityTier: "Tier",
    price: "Unit price",
    retailPrice: "Retail",
    platform: "Platform",
    certification: "Certification",
    logistics: "Logistics",
    tier: "Tier",
    shippingLabel: "Shipping",
    shippingText: "International freight is quoted separately based on the destination and shipping method.",
    invoiceLabel: "Invoice & taxes",
    invoiceText: "The sales contract will specify the invoice type and applicable taxes based on the agreed export arrangements.",
    paymentLabel: "Payment",
    paymentText: "Payment before delivery.",
    statementTitle: "Statement",
    statement: [
      "Quantity tiers apply per shipment. All prices are in USD.",
      "Customization is quoted separately.",
      "Prices and terms are negotiable before the contract is signed.",
    ],
    footLeft: "Qingping · qingping.co",
    footRight: "Generated from the Qingping product catalog",
    currencyCode: "USD",
    currencySymbol: "$",
    sellerPhoneLabel: "Phone",
    sellerPhone: "+86 10 8476 6899 / +86 189 1187 7866",
    emailLabel: "Email",
    sellerEmail: "sales@qingping.co",
    datePlaceholder: "YYYY-MM-DD",
    defaultTiers: ["1–49", "50–199", "200–499", "500+"],
  },
};

const root = document.querySelector("#quote-root");
const backLink = document.querySelector("#back-link");
const hint = document.querySelector("#toolbar-hint");
const resetBtn = document.querySelector("#reset-btn");
const printBtn = document.querySelector("#print-btn");
const langButtons = Array.from(document.querySelectorAll("[data-lang]"));

const CATALOG = {
  CGG3: { image: "media/images/quote-thumbs/goose-3.png", platforms: "米家", certifications: "SRRC · CE-RED · RoHS · FCC · GB 4943.1" },
  CGG3T: { image: "media/images/quote-thumbs/goose-3.png", platforms: "Matter", certifications: "SRRC · CE-RED · RoHS · FCC · GB 4943.1" },
  CGDK3: { image: "media/images/quote-thumbs/duck-3.png", platforms: "米家", certifications: "SRRC · CE-RED · RoHS · FCC · GB 4943.1" },
  CGM1: { image: "media/images/quote-thumbs/magpie-1.png", platforms: "米家", certifications: "SRRC · GB 4943.1 · CE-RED · RoHS · FCC · TELEC · BQB · OFCA · NCC" },
  CGP22W: { image: "media/images/quote-thumbs/pheasant-1.png", platforms: "", certifications: "CE-RED · RoHS · FCC · TELEC · PSE · IEC 62133" },
  CGP23W: { image: "media/images/quote-thumbs/pheasant-1.png", platforms: "", certifications: "CE-RED · RoHS · FCC · TELEC · PSE · IEC 62133" },
  CGP22N: { image: "media/images/quote-thumbs/pheasant-1.png", platforms: "", certifications: "CE-RED · RoHS · FCC · TELEC · PSE · IEC 62133" },
  CGP22C: { image: "media/images/quote-thumbs/pheasant-co2-1.png", platforms: "", certifications: "CE-RED · RoHS · FCC · TELEC · IEC 62133" },
  CGS2: { image: "media/images/quote-thumbs/snow-2.png", platforms: "米家", certifications: "SRRC · CE-RED · RoHS · FCC · TELEC · PSE" },
  "CGSPR1-1": { image: "media/images/quote-thumbs/sparrow-1.png", platforms: "米家", certifications: "SRRC · GB 4943.1 · CE-RED · RoHS · FCC · TELEC · PSE · BQB" },
  CGD1: { image: "media/images/quote-thumbs/dove-1.png", platforms: "米家", certifications: "CE-RED · FCC" },
  CGDN1: { image: "media/images/quote-thumbs/dany-1.png", platforms: "米家 / HomeKit", certifications: "SRRC · CE-RED · RoHS · FCC · TELEC · KC" },
  CGF2W: { image: "media/images/quote-thumbs/frog-1.png", platforms: "", certifications: "SRRC · CE-RED · RoHS · FCC · TELEC · GB 4943.1" },
  CGF2C: { image: "media/images/quote-thumbs/frog-1.png", platforms: "", certifications: "SRRC · CE-RED · RoHS · FCC · TELEC · GB 4943.1" },
  CGGK1: { image: "media/images/quote-thumbs/gecko-1.png", platforms: "", certifications: "CCC · SRRC · RoHS · GB 4943.1 · BQB" },
  CGR1W: { image: "media/images/quote-thumbs/robb-1.png", platforms: "", certifications: "SRRC · CE-RED · RoHS · GB 4943.1 · EMC" },
  CGR1PW: { image: "media/images/quote-thumbs/robb-1.png", platforms: "", certifications: "SRRC · CE-RED · RoHS · GB 4943.1 · EMC" },
  CGSW1D: { image: "media/images/quote-thumbs/swift-1.png", platforms: "", certifications: "" },
};

const LOGISTICS_FIELDS = [
  { zh: "包装", en: "Pkg" },
  { zh: "每箱", en: "Qty/ctn" },
  { zh: "外箱", en: "Box" },
  { zh: "箱重", en: "Weight" },
];

// 物流规格依次为：包装尺寸、每箱件数、外箱尺寸、每箱重量
const LOGISTICS = {
  CGS2: ["145×120×82 mm", "30 pcs", "617×308×272 mm", "17 kg"],
  CGDN1: ["104×54×104 mm", "50 pcs", "540×290×235 mm", "14.7 kg"],
  CGR1W: ["318.7×126×38.7 mm", "50 pcs", "655×338×416 mm", "24.44 kg"],
  CGR1PW: ["318.7×126×38.7 mm", "50 pcs", "655×338×416 mm", "24.44 kg"],
  CGG3: ["153×90×23 mm", "100 pcs", "605×338×210 mm", "12.2 kg"],
  CGG3T: ["153×90×23 mm", "100 pcs", "605×338×210 mm", "12.2 kg"],
  CGDK3: ["153×90×23 mm", "100 pcs", "605×338×210 mm", "12.2 kg"],
  CGM1: ["194×67×22 mm", "60 pcs", "386×265×245 mm", "6.985 kg"],
  CGP22W: ["125×118.5×37 mm", "60 pcs", "392×390×266 mm", "14.3 kg"],
  CGP23W: ["125×118.5×37 mm", "60 pcs", "392×390×266 mm", "14.3 kg"],
  CGP22N: ["125×118.5×37 mm", "60 pcs", "392×390×266 mm", "14.3 kg"],
  CGP22C: ["125×118.5×37 mm", "60 pcs", "392×390×266 mm", "14.5 kg"],
  CGF2W: ["160×130×40 mm", "60 pcs", "330×430×418 mm", "14.7 kg"],
  CGF2C: ["160×130×40 mm", "60 pcs", "330×430×418 mm", "14.7 kg"],
  CGD1: ["81.5×41.5×104 mm", "50 pcs", "435×235×240 mm", "9.3 kg"],
  CGGK1: ["100×100×55 mm", "40 pcs", "415×215×300 mm", "7.5 kg"],
  CGSW1D: ["100×100×55 mm", "40 pcs", "415×215×300 mm", "7.5 kg"],
  "CGSPR1-1": ["69×45×35 mm", "100 pcs", "290×190×250 mm", "5.9 kg"],
};

const QINGPING_BADGE =
  '<img class="badge-qingping" src="assets/brand/platforms/works-with-qingping.svg" alt="Works with Qingping">';
const APPLE_HOME_BADGE =
  '<img class="badge-partner" src="assets/brand/platforms/apple-home.svg" alt="Apple Home">';
const GOOGLE_HOME_BADGE =
  '<img class="badge-partner" src="assets/brand/platforms/google-home.svg" alt="Google Home">';

const CERT_REGIONS = [
  { zh: "中国", en: "China", certs: ["SRRC", "CCC", "GB 4943.1"] },
  { zh: "美国", en: "US", certs: ["FCC"] },
  { zh: "欧洲", en: "Europe", certs: ["CE-RED", "RoHS"] },
  { zh: "日本", en: "Japan", certs: ["TELEC", "PSE"] },
  { zh: "其他", en: "Other", certs: ["KC", "IEC 62133", "BQB", "EMC", "OFCA", "NCC"] },
];

function platformBadges(value, lang) {
  const badges = [];
  if (/Matter/i.test(value)) {
    badges.push('<img class="badge-matter" src="assets/brand/platforms/matter.svg" alt="Matter">');
    badges.push(APPLE_HOME_BADGE);
    badges.push(GOOGLE_HOME_BADGE);
  }
  if (/米家/.test(value)) {
    const label = lang === "en" ? "works with Xiaomi Home" : "已接入米家APP";
    badges.push(`<img class="badge-mijia" src="assets/brand/platforms/xiaomi-home-${lang}.png" alt="${label}">`);
  }
  if (/HomeKit/i.test(value)) {
    badges.push(APPLE_HOME_BADGE);
  }
  badges.push(QINGPING_BADGE);
  return `<div class="platform-list">${badges.join("")}</div>`;
}

function certRegions(value, lang) {
  if (!value) return "—";
  const tokens = value.split(" · ").filter(Boolean);
  const buckets = CERT_REGIONS.map((region) => ({ ...region, items: [] }));
  tokens.forEach((cert) => {
    const region = buckets.find((bucket) => bucket.certs.includes(cert)) || buckets[buckets.length - 1];
    region.items.push(cert);
  });
  return `<div class="cert-list">${buckets
    .filter((bucket) => bucket.items.length)
    .map(
      (bucket) => `
      <div class="cert-region">
        <span class="cert-region-label">${esc(bucket[lang])}</span>
        <span class="cert-region-items">${bucket.items
          .map((cert) => `<span class="cert-tag">${esc(cert)}</span>`)
          .join(" · ")}</span>
      </div>`
    )
    .join("")}</div>`;
}

function logisticsLine(code, slot, lang) {
  const values = LOGISTICS[code];
  const value = values ? values[slot] : "";
  const field = LOGISTICS_FIELDS[slot];
  return `<div class="logistics-line">
        <span class="logistics-label">${esc(lang === "zh" ? field.zh : field.en)}</span>
        <span class="logistics-value">${esc(value || "—")}</span>
      </div>`;
}

function todayIso() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => {
    switch (ch) {
      case "&": return "&amp;";
      case "<": return "&lt;";
      case ">": return "&gt;";
      case '"': return "&quot;";
      default: return "&#39;";
    }
  });
}

function emptyPrices() {
  return Object.fromEntries(MODELS.map((model) => [model.code, ["", "", "", ""]]));
}

function seededPrices() {
  return Object.fromEntries(
    MODELS.map((model) => [model.code, [...(PRICE_SEED[model.code]?.prices || ["", "", "", ""])]])
  );
}

function emptyRetailPrices() {
  return Object.fromEntries(MODELS.map((model) => [model.code, ""]));
}

function seededRetailPrices() {
  return Object.fromEntries(
    MODELS.map((model) => [model.code, PRICE_SEED[model.code]?.retail || ""])
  );
}

function seededUsdPrices() {
  return Object.fromEntries(
    MODELS.map((model) => [model.code, [...(USD_PRICE_SEED[model.code] || ["", "", "", ""])]])
  );
}

function emptyModelTiers() {
  return Object.fromEntries(
    MODELS.map((model) => [
      model.code,
      [...(PRICE_SEED[model.code]?.tiers || STRINGS.zh.defaultTiers)],
    ])
  );
}

function defaultState() {
  const date = todayIso();
  return {
    lang: "zh",
    seedVersion: SEED_VERSION,
    usdSeedVersion: USD_SEED_VERSION,
    meta: {
      date,
    },
    modelTiers: emptyModelTiers(),
    prices: {
      zh: seededPrices(),
      en: seededUsdPrices(),
    },
    retailPrices: {
      zh: seededRetailPrices(),
      en: emptyRetailPrices(),
    },
  };
}

function loadState() {
  const base = defaultState();
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  } catch {
    saved = null;
  }
  if (!saved || typeof saved !== "object") return base;

  const legacyTiers = saved.modelTiers ? null : saved.tiers?.zh;
  const state = {
    ...base,
    ...saved,
    meta: { ...base.meta, ...(saved.meta || {}) },
    modelTiers: { ...base.modelTiers, ...(saved.modelTiers || {}) },
    prices: { ...base.prices, ...(saved.prices || {}) },
    retailPrices: { ...base.retailPrices, ...(saved.retailPrices || {}) },
  };
  state.lang = saved.lang === "en" ? "en" : "zh";

  ["zh", "en"].forEach((lang) => {
    state.prices[lang] = state.prices[lang] || {};
    state.retailPrices[lang] = state.retailPrices[lang] || {};
    MODELS.forEach((model) => {
      const values = state.prices[lang][model.code];
      state.prices[lang][model.code] = Array.isArray(values)
        ? [0, 1, 2, 3].map((i) => String(values[i] ?? ""))
        : ["", "", "", ""];
      const retail = state.retailPrices[lang][model.code];
      state.retailPrices[lang][model.code] = typeof retail === "string" ? retail : "";
    });
  });

  MODELS.forEach((model) => {
    const values = saved.modelTiers?.[model.code] || legacyTiers || base.modelTiers[model.code];
    state.modelTiers[model.code] = base.modelTiers[model.code].map((tier, i) => {
      const savedTier = values?.[i];
      if (typeof savedTier !== "string") return tier;
      // Migrate the former default when its upper bound repeats the next starting quantity.
      const nextStart = base.modelTiers[model.code][i + 1]?.match(/^[\d,]+/)?.[0];
      if (nextStart && savedTier === tier.replace(/–[\d,]+$/, "–" + nextStart)) return tier;
      return savedTier;
    });
  });

  if (saved.seedVersion !== SEED_VERSION) {
    MODELS.forEach((model) => {
      const seed = PRICE_SEED[model.code];
      if (!seed) return;
      state.prices.zh[model.code] = [...seed.prices];
      state.retailPrices.zh[model.code] = seed.retail;
      state.modelTiers[model.code] = [...seed.tiers];
    });
    state.seedVersion = SEED_VERSION;
  }

  if (saved.usdSeedVersion !== USD_SEED_VERSION) {
    Object.entries(USD_PRICE_SEED).forEach(([code, prices]) => {
      state.prices.en[code] = [...prices];
    });
    state.usdSeedVersion = USD_SEED_VERSION;
  }

  return state;
}

const state = loadState();

const requestedLang = new URLSearchParams(window.location.search).get("lang");
if (requestedLang === "zh" || requestedLang === "en") {
  state.lang = requestedLang;
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* Storage may be unavailable in private browsing; the page still works. */
  }
}

function renderToolbar() {
  const t = STRINGS[state.lang];
  backLink.textContent = t.back;
  hint.textContent = t.hint;
  resetBtn.textContent = t.reset;
  printBtn.textContent = t.print;
  langButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === state.lang));
  });
  document.documentElement.lang = state.lang === "zh" ? "zh-Hans" : "en";
  document.title = t.docTitle;
}

function metaField(key, label, value, extra = "") {
  return `
    <div class="field">
      <label for="meta-${key}">${esc(label)}</label>
      <input id="meta-${key}" data-meta="${key}" value="${esc(value)}" ${extra}>
    </div>`;
}

function metaValue(label, value, href = "") {
  return `
    <div class="field">
      <label>${esc(label)}</label>
      <div class="meta-value">${
        href ? `<a href="${href}">${esc(value)}</a>` : esc(value)
      }</div>
    </div>`;
}

function render() {
  const t = STRINGS[state.lang];
  const lang = state.lang;
  const prices = state.prices[lang];
  const retailPrices = state.retailPrices[lang];
  const visibleSlots = lang === "en" ? [1, 2, 3] : [0, 1, 2, 3];
  const models = lang === "en" ? MODELS.filter((model) => USD_PRICE_SEED[model.code]) : MODELS;
  renderToolbar();

  root.innerHTML = `
    <article class="quote-sheet">
      <header class="quote-head">
        <div class="brand-lockup">
          <img class="brand-wordmark" src="assets/brand/qingping-wordmark-green.svg" alt="Qingping 青萍">
          <p class="brand-slogan">${esc(t.sloganPrimary)}<span>${esc(t.sloganSecondary)}</span></p>
        </div>
        <div class="doc-title">
          <h1>${esc(t.title)}</h1>
          <p class="subtitle">${esc(t.subtitle)}</p>
        </div>
      </header>

      <section class="meta-row" aria-label="${esc(t.title)}">
        ${metaField("date", t.date, state.meta.date, 'placeholder="YYYY-MM-DD"')}
        <div class="field">
          <label>${esc(t.currency)}</label>
          <div class="currency-value">${esc(t.currencyCode)} <span>${esc(t.currencySymbol)}</span></div>
        </div>
        ${metaValue(t.sellerPhoneLabel, t.sellerPhone)}
        ${metaValue(t.emailLabel, t.sellerEmail, `mailto:${t.sellerEmail}`)}
      </section>

      <div class="table-wrap">
        <table class="quote-table">
          <thead>
            <tr>
              <th class="col-image" scope="col">${esc(t.product)}</th>
              <th class="col-model-name" scope="col">${esc(t.modelName)}</th>
              <th class="col-tier" scope="col">${esc(t.quantityTier)}</th>
              <th class="col-price" scope="col">${esc(t.price)}</th>
              ${lang === "zh" ? `<th class="col-retail" scope="col">${esc(t.retailPrice)}</th>` : ""}
              <th class="col-platform" scope="col">${esc(t.platform)}</th>
              <th class="col-cert" scope="col">${esc(t.certification)}</th>
              <th class="col-logistics" scope="col">${esc(t.logistics)}</th>
            </tr>
          </thead>
          ${models.map((model) => {
            const info = CATALOG[model.code] || {};
            return `
            <tbody class="product-group">
              ${visibleSlots
                .map(
                  (slot) => `
                <tr>
                  ${
                    slot === visibleSlots[0]
                      ? `
                    <td rowspan="${visibleSlots.length}" class="cell-image">
                      ${
                        info.image
                          ? `<img class="product-thumb" src="${esc(info.image)}" alt="${esc(model[lang])}">`
                          : `<span class="thumb-empty">—</span>`
                      }
                    </td>
                    <td rowspan="${visibleSlots.length}" class="cell-model-name">
                      <span class="model-code">${esc(model.code)}</span>
                      <span class="model-name">${esc(model[lang])}</span>
                    </td>`
                      : ""
                  }
                  <td class="cell-tier">
                    <input class="tier-cell-input" data-model-tier="${esc(model.code)}" data-slot="${slot}"
                           value="${esc(state.modelTiers[model.code][slot])}"
                           aria-label="${esc(model.code)} ${esc(t.quantityTier)} ${slot + 1}">
                  </td>
                  <td class="price-cell">
                    <div class="money-field">
                      <span class="money-symbol">${esc(t.currencySymbol)}</span>
                      <input class="price-input" inputmode="decimal" data-price="${esc(model.code)}"
                             data-slot="${slot}" value="${esc(prices[model.code][slot])}" placeholder="—"
                             aria-label="${esc(model.code)} ${esc(t.tier)} ${slot + 1}">
                    </div>
                  </td>
                  ${
                    slot === visibleSlots[0] && lang === "zh"
                      ? `
                    <td rowspan="${visibleSlots.length}" class="cell-retail">
                      <div class="money-field">
                        <span class="money-symbol">${esc(t.currencySymbol)}</span>
                        <input class="retail-input" inputmode="decimal" data-retail="${esc(model.code)}"
                               value="${esc(retailPrices[model.code])}" placeholder="—"
                               aria-label="${esc(model.code)} ${esc(t.retailPrice)}">
                      </div>
                    </td>`
                      : ""
                  }
                  ${
                    slot === visibleSlots[0]
                      ? `
                    <td rowspan="${visibleSlots.length}" class="cell-platform">${platformBadges(info.platforms, lang)}</td>
                    <td rowspan="${visibleSlots.length}" class="cell-cert">${certRegions(info.certifications, lang)}</td>
                  `
                      : ""
                  }
                  ${lang === "zh"
                    ? `<td class="cell-logistics">${logisticsLine(model.code, slot, lang)}</td>`
                    : slot === visibleSlots[0]
                      ? `<td class="cell-logistics" rowspan="${visibleSlots.length}">${LOGISTICS_FIELDS.map((_, i) => logisticsLine(model.code, i, lang)).join("")}</td>`
                      : ""}
                </tr>`
                )
                .join("")}
            </tbody>`;
          }).join("")}
        </table>
      </div>

      <section class="terms">
        <div class="terms-grid">
          <div class="term">
            <h3>${esc(t.shippingLabel)}</h3>
            <p>${esc(t.shippingText)}</p>
          </div>
          <div class="term">
            <h3>${esc(t.invoiceLabel)}</h3>
            <p>${esc(t.invoiceText)}</p>
          </div>
          <div class="term">
            <h3>${esc(t.paymentLabel)}</h3>
            <p>${esc(t.paymentText)}</p>
          </div>
        </div>
        <div class="statement">
          <h2>${esc(t.statementTitle)}</h2>
          <ol>
            ${t.statement.map((item) => `<li>${esc(item)}</li>`).join("")}
          </ol>
        </div>
      </section>

      <footer class="quote-foot">
        <span>${esc(t.footLeft)}</span>
        <span>${esc(t.footRight)}</span>
      </footer>
    </article>`;

  fitAllMoneyInputs();
}

let moneyMeasure = null;

function measureMoneyText(input, text) {
  if (!moneyMeasure) {
    moneyMeasure = document.createElement("span");
    moneyMeasure.setAttribute("aria-hidden", "true");
    moneyMeasure.style.cssText =
      "position:absolute;left:-9999px;top:0;visibility:hidden;white-space:pre;";
    document.body.append(moneyMeasure);
  }
  const style = getComputedStyle(input);
  moneyMeasure.style.fontFamily = style.fontFamily;
  moneyMeasure.style.fontSize = style.fontSize;
  moneyMeasure.style.fontWeight = style.fontWeight;
  moneyMeasure.style.fontStyle = style.fontStyle;
  moneyMeasure.style.fontVariantNumeric = style.fontVariantNumeric;
  moneyMeasure.style.letterSpacing = style.letterSpacing;
  moneyMeasure.textContent = text;
  return moneyMeasure.getBoundingClientRect().width;
}

function fitMoneyInput(input) {
  if (!input) return;
  const style = getComputedStyle(input);
  const fontSize = parseFloat(style.fontSize);
  if (!fontSize) return;
  const text = input.value || input.placeholder || "—";
  const width = measureMoneyText(input, text);
  input.style.width = `${Math.max(1.5, width / fontSize + 0.06).toFixed(3)}em`;
}

function fitAllMoneyInputs() {
  document.querySelectorAll("[data-price], [data-retail]").forEach(fitMoneyInput);
}

root.addEventListener("input", (event) => {
  const el = event.target;

  if (el.matches("[data-meta]")) {
    state.meta[el.dataset.meta] = el.value;
  } else if (el.matches("[data-model-tier]")) {
    state.modelTiers[el.dataset.modelTier][Number(el.dataset.slot)] = el.value;
  } else if (el.matches("[data-price]")) {
    state.prices[state.lang][el.dataset.price][Number(el.dataset.slot)] = el.value;
    fitMoneyInput(el);
  } else if (el.matches("[data-retail]")) {
    state.retailPrices[state.lang][el.dataset.retail] = el.value;
    fitMoneyInput(el);
  } else {
    return;
  }

  save();
});

langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const lang = button.dataset.lang;
    if (lang === state.lang) return;
    state.lang = lang;
    save();
    render();
  });
});

function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[data-src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === "1") resolve();
      else {
        existing.addEventListener("load", () => resolve(), { once: true });
        existing.addEventListener("error", reject, { once: true });
      }
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.dataset.src = src;
    script.addEventListener("load", () => {
      script.dataset.loaded = "1";
      resolve();
    }, { once: true });
    script.addEventListener("error", reject, { once: true });
    document.head.append(script);
  });
}

function waitForImages() {
  return Promise.all(
    Array.from(document.images)
      .filter((image) => !image.complete)
      .map(
        (image) =>
          new Promise((resolve) => {
            image.addEventListener("load", resolve, { once: true });
            image.addEventListener("error", resolve, { once: true });
          })
      )
  );
}

const MAX_GROUPS_PER_PAGE = 8;

function buildPdfPages(stage) {
  const source = document.querySelector(".quote-sheet");
  source.querySelectorAll("input").forEach((input) => input.setAttribute("value", input.value));

  const clone = source.cloneNode(true);
  const imageData = window.QINGPING_IMAGE_DATA || {};
  clone.querySelectorAll("img").forEach((image) => {
    const key = image.getAttribute("src");
    if (key && imageData[key]) image.setAttribute("src", imageData[key]);
  });
  const head = clone.querySelector(".quote-head");
  const meta = clone.querySelector(".meta-row");
  const tableWrap = clone.querySelector(".table-wrap");
  const tail = clone.querySelectorAll(".terms, .quote-foot");

  const probe = document.createElement("div");
  probe.className = "pdf-page";
  const probeSheet = document.createElement("article");
  probeSheet.className = "quote-sheet";
  probeSheet.append(head, meta, tableWrap);
  probe.append(probeSheet);
  stage.append(probe);

  const table = tableWrap.querySelector(".quote-table");
  const thead = table.querySelector("thead");
  const groups = Array.from(table.querySelectorAll("tbody.product-group"));
  const heights = groups.map((group) => group.getBoundingClientRect().height);
  const pageHeight = probe.clientHeight;
  const headerHeight =
    table.getBoundingClientRect().top -
    probeSheet.getBoundingClientRect().top +
    thead.getBoundingClientRect().height;
  const theadHeight = thead.getBoundingClientRect().height;
  stage.removeChild(probe);

  const buildTableWrap = (chunk) => {
    const wrap = document.createElement("div");
    wrap.className = "table-wrap";
    const newTable = document.createElement("table");
    newTable.className = "quote-table";
    newTable.append(thead.cloneNode(true));
    chunk.forEach((group) => newTable.append(group));
    wrap.append(newTable);
    return wrap;
  };

  const buildPage = (chunk, index, withTail) => {
    const page = document.createElement("div");
    page.className = index === 0 ? "pdf-page" : "pdf-page pdf-page--continued";
    const sheet = document.createElement("article");
    sheet.className = "quote-sheet";
    if (index === 0) sheet.append(head, meta);
    sheet.append(buildTableWrap(chunk));
    if (withTail) sheet.append(...tail);
    page.append(sheet);
    stage.append(page);
    return page;
  };

  const chunks = [];
  let cursor = 0;
  let first = true;
  while (cursor < groups.length) {
    const capacity = first ? pageHeight - headerHeight : pageHeight - theadHeight;
    let used = 0;
    let end = cursor;
    while (
      end < groups.length &&
      end - cursor < MAX_GROUPS_PER_PAGE &&
      used + heights[end] <= capacity - 0.5
    ) {
      used += heights[end];
      end += 1;
    }
    if (end === cursor) end = cursor + 1;
    chunks.push(groups.slice(cursor, end));
    cursor = end;
    first = false;
  }

  while (chunks.length > 0) {
    const lastChunk = chunks[chunks.length - 1];
    if (lastChunk.length <= 1) break;
    const lastProbe = buildPage(lastChunk, chunks.length - 1, true);
    const fits = lastProbe.querySelector(".quote-sheet").getBoundingClientRect().height <= pageHeight + 0.5;
    stage.removeChild(lastProbe);
    if (fits) break;
    chunks.push([lastChunk.pop()]);
  }

  return chunks.map((chunk, index) => buildPage(chunk, index, index === chunks.length - 1));
}

async function exportPdf() {
  const t = STRINGS[state.lang];
  const originalLabel = printBtn.textContent;
  printBtn.disabled = true;
  printBtn.textContent = t.exporting;

  const overlay = document.createElement("div");
  overlay.className = "pdf-overlay";
  overlay.textContent = t.exporting;
  document.body.append(overlay);

  const printStyles = document.getElementById("print-styles");
  const previousMedia = printStyles ? printStyles.media : null;
  if (printStyles) printStyles.media = "all";
  document.body.classList.add("pdf-export");

  let stage = null;

  try {
    await Promise.all([
      loadScriptOnce("assets/quote-export-assets.js?v=xiaomihome2"),
      loadScriptOnce("assets/vendor/html-to-image.js"),
      loadScriptOnce("assets/vendor/jspdf.umd.min.js"),
    ]);
    await waitForImages();
    await document.fonts.ready;

    stage = document.createElement("div");
    stage.className = "pdf-stage";
    document.body.append(stage);

    const pages = buildPdfPages(stage);
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4", compress: true });

    for (let index = 0; index < pages.length; index += 1) {
      const page = pages[index];
      const canvas = await window.htmlToImage.toCanvas(page, {
        pixelRatio: 3,
        backgroundColor: "#ffffff",
        fontEmbedCSS: window.QINGPING_FONT_CSS || "",
      });

      if (index > 0) pdf.addPage();
      pdf.addImage(canvas.toDataURL("image/png"), "PNG", 11, 9, 188, 279);
    }

    const date = (state.meta.date || todayIso()).replace(/[^\w-]+/g, "");
    pdf.save(`${t.pdfFileName}-${date}.pdf`);
    return null;
  } catch (error) {
    console.error(error);
    alert(t.exportError);
    throw error;
  } finally {
    if (stage) stage.remove();
    overlay.remove();
    if (printStyles) printStyles.media = previousMedia || "print";
    document.body.classList.remove("pdf-export");
    printBtn.disabled = false;
    printBtn.textContent = originalLabel;
  }
}

printBtn.addEventListener("click", () => {
  exportPdf().catch(() => {});
});

resetBtn.addEventListener("click", () => {
  if (!window.confirm(STRINGS[state.lang].resetConfirm)) return;
  state.prices = { zh: emptyPrices(), en: emptyPrices() };
  state.retailPrices = { zh: emptyRetailPrices(), en: emptyRetailPrices() };
  save();
  render();
});

render();

document.fonts.ready.then(fitAllMoneyInputs);
