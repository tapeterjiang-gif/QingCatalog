"use strict";

const DATA_BASE = "dist/";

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
