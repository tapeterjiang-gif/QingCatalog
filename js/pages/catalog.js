"use strict";

(() => {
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

  async function initHome() {
    bindStatusTabs();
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

  startPage(initHome, () => { if (state.index) renderHome(); });
})();
