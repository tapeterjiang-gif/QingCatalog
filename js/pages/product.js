"use strict";

(() => {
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

  startPage(initProduct, () => {
    if (state.product) renderProduct();
    else if (state.notFound) renderNotFound();
  });
})();
