"use strict";

(() => {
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

  startPage(initFaqPage, renderFaqPage);
})();
