"use strict";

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
