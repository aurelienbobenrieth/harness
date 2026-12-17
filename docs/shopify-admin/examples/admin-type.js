/** @attribution Shopify Admin typography and Polaris font registration (rendering reference) */
(() => {
  const mode = new URLSearchParams(location.search).get("font") ?? document.documentElement.dataset.font;
  if (mode === "polaris") {
    const runtime = document.createElement("script");
    runtime.src = "https://cdn.shopify.com/shopifycloud/polaris-2.js";
    document.head.append(runtime);
  } else if (mode !== "local" && !Array.from(document.fonts).some((face) => face.family === "ShopifyInter")) {
    const sheet = document.createElement("link");
    sheet.rel = "stylesheet";
    sheet.crossOrigin = "anonymous";
    sheet.referrerPolicy = "no-referrer";
    sheet.href = "https://shopify-assets.shopifycdn.com/static/fonts/shopifyinter/v0/styles.css";
    document.head.append(sheet);
  }
  window.addEventListener("load", async () => {
    const faces = await document.fonts.load("450 13px ShopifyInter", "Mandats").catch(() => []);
    const loaded = faces.some((face) => face.status === "loaded");
    document.documentElement.dataset.typeface = loaded ? "ShopifyInter" : "fallback";
    if (parent !== window) parent.postMessage({ type: "admin:typeface", loaded }, "*");
  });
})();
