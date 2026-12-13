"use strict";

(() => {
  function overviewGroups() {
    const groups = new Map();
    for (const product of state.overviewProducts) {
      if (!state.showDiscontinued && product.status === "discontinued") continue;
      const { family } = product;
      if (!groups.has(family)) groups.set(family, { family, products: [] });
      groups.get(family).products.push(product);
    }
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
    const rows = groups.map((group) => {
      return group.products.map((product, productIndex) => {
        const { models } = product;
        const versionLabel = `${group.family} ${product.version ?? "—"}${product.lite ? " Lite" : ""}`;
        const imagesCell = `<th class="overview-family" scope="rowgroup" rowspan="${models.length}"><div class="overview-family-inner">${product.cover ? `<img src="${esc(product.cover)}" alt="${esc(versionLabel)}" loading="lazy">` : ""}<span>${esc(versionLabel)}</span></div></th>`;
        const nameContent = `<span>${esc(product.name?.["zh-Hans"] || "")}</span><span class="name-en">${esc(product.name?.en || "")}</span>`;
        return models.map((row, i) => {
          const { model, comm, colorCode, platforms: platform } = row;
          const connection = comm ? comms[comm] : row.connection;
          const color = comm ? colors[colorCode] : row.color;
          const custom = customs[row.custom] || row.customization;
          const rowClass = [
            i === 0 && productIndex === 0 ? "overview-family-start" : "",
            product.status === "discontinued" ? "is-discontinued" : "",
          ].filter(Boolean).join(" ");
          return `<tr class="${rowClass}">
            ${i === 0 ? imagesCell : ""}
            <td data-label="${esc(t("overviewModel"))}"><a class="overview-model${comm ? "" : " is-legacy"}" href="product.html?slug=${encodeURIComponent(product.slug)}"><code>${esc(model)}</code></a></td>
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
      const overview = await loadJSON("model-overview.json");
      state.overviewProducts = overview.products;
      renderModelOverview();
    } catch (error) {
      console.error(error);
      const root = $("#model-overview-root");
      if (root) root.innerHTML = `<p class="empty">${esc(t("loadError"))}</p>`;
    }
  }

  startPage(initModelOverview, renderModelOverview);
})();
