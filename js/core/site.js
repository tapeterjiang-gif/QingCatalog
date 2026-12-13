"use strict";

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

// 页面脚本在文档末尾调用，语言变化时只重绘当前页。
function startPage(init, refresh = () => {}) {
  applyStaticI18n();
  setPageMeta();
  bindLanguageSwitch(refresh);
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());
  if (init) init();
}
