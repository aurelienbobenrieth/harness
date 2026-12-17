/** @attribution Shopify Admin navigation and App Bridge host responsibilities (interaction inspiration) */
function mountAdmin(appBridge = window.shopify) {
  const page = document.body.dataset.page;
  const mobile = matchMedia("(max-width:767px)");
  const small = matchMedia("(max-width:799px)");
  const params = new URLSearchParams(location.search);
  const embedded = document.body.hasAttribute("data-embedded") || params.has("embedded");
  const html = document.documentElement;
  const typography = document.createElement("style");
  typography.textContent = `@font-face{font-family:"Admin Local";src:local("Segoe UI Variable Text");font-weight:100 900;size-adjust:108.5%}
 :root{--admin-type:ShopifyInter,"Inter Variable",Inter,"Admin Local",system-ui,sans-serif;--admin-features:"calt","cv02","cv03","cv04","cv09","ss03"}
 *,::before,::after{font-feature-settings:var(--admin-features)!important}`;
  document.head.append(typography);
  if (embedded) {
    html.setAttribute("data-embedded", "");
    const style = document.createElement("style");
    style.textContent =
      "html:root[data-embedded]{background:white;--host-width:0px}html[data-embedded] body{--gutter:0px;--rail:0px;margin:0;border-radius:0;height:100dvh}";
    document.head.append(style);
    document.addEventListener("admin:toast", (e) => appBridge?.toast?.show(e.detail.message));
    const save = document.querySelector("[data-admin-save]");
    const discard = document.querySelector("[data-admin-discard]");
    if (save && discard && appBridge?.saveBar) {
      const bar = document.createElement("ui-save-bar");
      bar.id = "draft-actions";
      const primary = document.createElement("button");
      primary.setAttribute("variant", "primary");
      primary.addEventListener("click", () => save.click());
      const secondary = document.createElement("button");
      secondary.addEventListener("click", () => discard.click());
      bar.append(primary, secondary);
      document.body.append(bar);
      save.hidden = discard.hidden = true;
      let visible = false;
      document.addEventListener("admin:dirty", (e) => {
        if (visible === e.detail.dirty) return;
        visible = e.detail.dirty;
        if (visible) appBridge.saveBar.show(bar.id);
        else appBridge.saveBar.hide(bar.id);
      });
    }
    return;
  }
  const frame = document.createElement("admin-frame");
  document.body.append(frame);
  const ui = frame.attachShadow({ mode: "open" });
  const get = (selector) => ui.querySelector(selector);
  const paths = {
    home: "M2 8q0-1.6 1.4-2.7l3-2.6q1.6-1.3 3.2 0l3 2.6Q14 6.4 14 8v3q0 3-3 3H5q-3 0-3-3ZM6 11h4",
    orders: "M2 8l2-5h8l2 5v5H2ZM2 8h4q2 4 4 0h4",
    products: "M2 8l5-6h7v7l-6 5Z M10.5 5.5h.2",
    people: "M11 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM2 14q0-5 6-5t6 5Z",
    growth: "M2 12a6.5 6.5 0 1 1 12 0M8 10l4-6M8 10v1",
    sale: "M8 1l2 2h3v3l2 2-2 2v3h-3l-2 2-2-2H3v-3L1 8l2-2V3h3Zm-2 9 4-4M6 6h.1M10 10h.1",
    media: "M2 3h12v8H2Zm0 6 3-2 2 2 3-4 4 4M2 14h12",
    globe: "M14 8a6 6 0 1 1-12 0 6 6 0 1 1 12 0M2 8h12M8 2q-5 6 0 12 5-6 0-12",
    bank: "M1 6l7-4 7 4Zm3 2v4m4-4v4m4-4v4M2 14h12",
    chart: "M2 14V8h2v6zm5 0V2h2v12zm5 0V5h2v9z",
    store: "M2 7l2-5h8l2 5q-2 3-4 0-2 3-4 0-2 3-4 0ZM3 9v5h10V9M7 14v-3h2v3",
    apps: "M2 2h4v4H2zm0 8h4v4H2zm8 0h4v4h-4zm0-6h4m-2-2v4",
    tileStore:
      "M4.5 1.8h7q2.7 0 2.7 2.7v7q0 2.7-2.7 2.7h-7q-2.7 0-2.7-2.7v-7q0-2.7 2.7-2.7ZM5 5.2h6l.6 2q-1.2 1.3-2.3 0-1.3 1.3-2.6 0-1.1 1.3-2.3 0ZM5.6 9v2.6h4.8V9",
    tileSpark:
      "M4.5 1.8h7q2.7 0 2.7 2.7v7q0 2.7-2.7 2.7h-7q-2.7 0-2.7-2.7v-7q0-2.7 2.7-2.7ZM8 4.6q.4 2.9 3.2 3.4-2.8.5-3.2 3.4-.4-2.9-3.2-3.4 2.8-.5 3.2-3.4Z",
    tilePos: "M4.5 1.8h7q2.7 0 2.7 2.7v7q0 2.7-2.7 2.7h-7q-2.7 0-2.7-2.7v-7q0-2.7 2.7-2.7ZM6 4.8h4v6.4H6ZM7.3 9.4h1.4",
    tileApp: "M4.5 1.8h7q2.7 0 2.7 2.7v7q0 2.7-2.7 2.7h-7q-2.7 0-2.7-2.7v-7q0-2.7 2.7-2.7ZM5.4 8h5.2M8 5.4v5.2",
    settings:
      "M6 2h4l1 2 2 .3 1 3-1 1 1 2-2 3h-2l-1 1H6l-1-2H3L1.5 9 3 7l-1-2 2-2 1 .5ZM10 8a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
    bell: "M3 11q2-2 2-5a3 3 0 0 1 6 0q0 3 2 5ZM7 14h2",
    rail: "M4 2h8q2 0 2 2v8q0 2-2 2H4q-2 0-2-2V4q0-2 2-2M6 2v12",
    panel: "M4 1.75h8q2.25 0 2.25 2.25v8q0 2.25-2.25 2.25H4q-2.25 0-2.25-2.25V4Q1.75 1.75 4 1.75ZM10.75 4.5v7",
    search: "M11.5 6.5a5 5 0 1 1-10 0 5 5 0 1 1 10 0M10 10l4 4",
    menu: "M2 4h12M2 8h12M2 12h12",
    close: "M3 3l10 10M13 3 3 13",
    plus: "M8 3.75v8.5M3.75 8h8.5",
    assist: "M7 2q0 5 5 5-5 0-5 6 0-6-5-6 5 0 5-5ZM13 10v4m-2-2h4",
    mic: "M6 4a2 2 0 0 1 4 0v3a2 2 0 0 1-4 0ZM3 7a5 5 0 0 0 10 0M8 12v2",
    audio: "M2 7v2M5 4v8M8 2v12M11 5v6M14 7v2",
  };
  const icon = (name, size = 16) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
  const chevron =
    '<i aria-hidden="true"><svg width="5" height="8" viewBox="0 0 5 8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M1 1l3 3-3 3"/></svg></i>';
  const groups = [
    ["home", "Home"],
    ["orders", "Orders", ["Drafts", "Shipping labels", "Abandoned checkouts"]],
    ["products", "Products", ["Collections", "Inventory", "Purchase orders", "Transfers", "Gift cards"]],
    ["people", "Customers", ["Segments"]],
    ["growth", "Growth"],
    ["sale", "Discounts"],
    ["media", "Content"],
    ["globe", "Markets"],
    ["bank", "Finance"],
    ["chart", "Analytics", ["Reports", "Live view"]],
  ];
  const current = page === "products" ? "products" : "orders";
  const parent = (key) => (key !== current ? "" : page === "draft" ? "data-open" : 'aria-current="page"');
  const navItem = (key, title, extra = "", glyph = key) =>
    `<button data-key="${key}" aria-label="${title}" ${parent(key)}>${paths[glyph] ? icon(glyph) : ""}<span>${title}</span>${extra}</button>`;
  const pin = '<i class="pin" aria-hidden="true"></i>';
  const subnav = (key, title, kids = []) =>
    `<section class="sub">${[...(key === "products" || key === "orders" ? ["All " + title.toLowerCase()] : []), ...kids].map((s, i) => `<button class="${i === 0 ? "all" : ""}" data-key="${s === "Drafts" ? "draft" : s === "All products" ? "products" : s}" ${(s === "Drafts" && page === "draft") || (s === "All products" && page === "products") ? 'aria-current="page"' : ""}>${s}</button>`).join("")}</section>`;
  ui.innerHTML = `<style>
 *{box-sizing:border-box}
 *,::before,::after{font-feature-settings:var(--admin-features)!important}
 :host{font:450 13px/20px var(--admin-type);letter-spacing:-.01em;color:#dcdcdc;--dark:#0a0a0a;--hover:#ffffff0f;--e:cubic-bezier(.2,.8,0,1);--lift:inset 0 0 0 1px #ffffff05,inset 0 1px 1px #ffffff0f,inset 0 0 12px 1px #ffffff0f,0 1px 2px #0000001a,0 0 0 1px #0000001a;--shadow:0 10px 32px #0002,0 1px 5px #0000000d,0 0 0 1px #0001}
 [hidden]{display:none!important}
 :where(nav,#fly) button::before,#search::before,#rail b,em,#assistant,#fly,dialog{corner-shape:superellipse(1.333)}
 button,input{color:inherit;font:inherit;border:0;background:transparent;padding:0;outline-offset:-2px}
 button{cursor:pointer;display:flex;align-items:center;text-align:left;gap:8px;min-height:30px;border-radius:12px;width:100%;padding:0 8px;white-space:nowrap;letter-spacing:inherit;transition:color .4s var(--e)}
 button:focus-visible{outline:2px solid #5083f0}
 svg{flex:none;color:#8c8c8c;transition:color .4s var(--e)}[aria-current] svg{color:inherit}
 :where(nav,#fly) button{position:relative;isolation:isolate}
 :where(nav,#fly) button::before{content:"";position:absolute;inset:.5px 0;z-index:-1;border-radius:13px;background:var(--hover);opacity:0;transition:opacity .15s ease;pointer-events:none}
 @media(hover:hover){:where(nav,#fly) button:hover{color:#fcfcfc}:where(nav,#fly) button:hover::before{opacity:1}}
 :where(nav,#fly) button:focus-visible::before{opacity:1}
 :where(nav,#fly) button:active::before{opacity:1;background:#ffffff17}
 nav{background:var(--dark);position:fixed;inset:0 auto 0 0;display:flex;flex-direction:column;width:220px;padding:0 14px 15px;z-index:11;overflow:clip;transition:width .25s var(--e)}
 header,footer{display:flex;align-items:center;gap:6px;min-height:54px}
 header{position:relative;padding:5px 0 0 6px}
 #collapse{position:absolute;top:17px;right:-6px;color:#dcdcdc;opacity:.7;transition:opacity .4s var(--e)}
 #collapse svg{color:inherit}
 #collapse::before{display:none}
 @media(hover:hover){#collapse:hover{background:#ffffff0f}}
 #collapse:is(:hover,:focus-visible){opacity:1}
 #collapse svg,#brand{transition:opacity .15s,scale .15s}
 #collapse.play{animation:unfold .4s var(--e)}
 :host([tight]) #collapse{right:0}
 :host([tight]) #collapse svg{width:13px;height:13px}
 :host([tight]) #collapse.play{animation-duration:.25s}
 :host([tight]) #collapse:not(:hover,:focus-visible) svg,:host([tight]) header:has(#collapse:is(:hover,:focus-visible)) #brand{opacity:0;scale:.8}
 @keyframes unfold{from{scale:.75;opacity:0;filter:blur(2px)}}
 #brand{width:20px;height:20px;margin:2px 0 0 1px;transform:rotate(-8deg);border-radius:7px;background:linear-gradient(130deg,#a5f44e,#47a01e);color:#082d0c;font:800 13px/20px var(--admin-type);text-align:center;box-shadow:inset 0 1px #fff6}
 header button, footer button{width:32px}
 #search{width:192px;margin:3.5px 0 13.5px;color:#a6a6a6;padding:0 10px 0 8px;min-height:29px;font-weight:400;border-radius:13px;transition:color .4s var(--e)}
 #search::before{inset:0;opacity:1;background:#ffffff30;box-shadow:var(--lift);transition:background-color .4s var(--e)}
 #search svg{color:inherit}
 @media(hover:hover){#search:hover{color:#dcdcdc}#search:hover::before{background:#ffffff4a}}
 kbd{font:inherit;margin-left:auto}
 @media(min-width:768px){
 #rail button,#search{filter:blur(0px)}
 :host([tight]) #search{height:36px;margin-block:0 10px}
 }
 #rail button svg{transition:opacity 150ms ease,color .4s var(--e)}
 #rail button:not([aria-current],:focus-visible) svg,#settings svg,footer button:last-child svg{opacity:.9}
 @media(hover:hover){#rail button:not([aria-current]):hover svg,:is(#settings,footer) button:hover svg{opacity:1;color:#fcfcfc}}
 #rail{overflow:auto;scrollbar-width:none;flex:1;margin:0 -10px 0 0;padding:0 10px 0 0}
 nav [aria-current]{color:#fcfcfc;font-weight:500}
 nav [aria-current]::before{opacity:1;background:#ffffff1c;box-shadow:var(--lift)}
 .sub button{padding-left:32px;color:#a6a6a6}.sub button.all{display:none}
 .sub button[aria-current]{color:#fcfcfc}
 #rail>[data-open]{color:#fcfcfc}
 #rail>button[data-open] svg{color:#fcfcfc;opacity:1}
 :host([tight]) #rail>[data-open]::before{opacity:1;background:#ffffff1c;box-shadow:var(--lift)}
 #rail>button:has(b){padding-right:5px}
 b{margin-left:auto;border-radius:8px;background:#ffffff26;font:600 12px/18px var(--admin-type);letter-spacing:-.06px;padding:1px 6px;font-variant-numeric:tabular-nums;color:#dcdcdc}
 .group{font:500 12px/16px var(--admin-type);letter-spacing:normal;color:#a6a6a6;min-height:24px;width:auto;margin:12px 0 2px -2px;padding:0 8px;border-radius:8px;gap:6px}
 .group::before{border-radius:8px;inset:0}
 .channel+.group{margin-top:16px}
 .group+.channel:last-child{margin-top:10px}
 .group i{display:block;width:5px;height:8px;flex:none;color:#8c8c8c;transition:opacity .15s ease}
 :host(:not([tight])) .group>svg{display:none}
 .group i svg{color:inherit;display:block}
 .pin{margin-left:auto;margin-right:8px;width:3px;height:3px;border-radius:50%;background:#8c8c8c;flex:none}
 footer{min-height:30px;height:30px;flex-shrink:0;margin-right:-2px;gap:0;transition:height .25s var(--e)}
 footer button:first-child{width:166px;flex:none;min-width:0;padding:0 6px;gap:6px}
 footer button:last-child{width:28px;margin-left:auto;padding:0 6px}
 footer p{margin:0;font:450 13px/16px var(--admin-type);letter-spacing:normal;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;flex:1}
 em{display:grid;place-items:center;font:600 7px/1 var(--admin-type);letter-spacing:.02em;font-style:normal;background:#50ac0e;color:#fff;width:20px;height:20px;border-radius:6px;flex:none}
 footer b{margin:0;background:#373737;color:#aaa;font:450 12px/18px var(--admin-type);letter-spacing:-.06px;padding:1px 8px;flex:none}
 :host([tight]) nav{width:60px;padding-right:14px}
 nav :is(span:not(#brand),kbd,b,p,i), nav .group{transition:opacity .15s ease}
 :host([tight]) nav :is(span:not(#brand),kbd,b,p,i){opacity:0;pointer-events:none}
 :host([tight]) nav :is(.sub,.channel){display:none}
 :host([tight]) nav button{overflow:clip}
 :host([tight]) .group{width:32px;min-height:30px;margin:30px 0 0;font-size:13px;color:#dcdcdc;overflow:visible}
 :host([tight]) .group::after{content:"";position:absolute;left:8px;top:-16px;width:16px;height:1px;background:#ffffff1c}
 :host([tight]) footer{height:72px;flex-direction:column-reverse;justify-content:flex-start;align-items:flex-start;gap:6px}
 :host([tight]) footer button:last-child{animation:unfold .4s .1s var(--e) backwards;margin:0;width:32px;padding:0 8px}
 :host([tight]) footer button:first-child{width:32px}
 :host([tight]) #search{width:32px;padding-left:8px}
 :host([tight]) #search::before{opacity:0}
 #fly{position:fixed;z-index:15;left:65px;min-width:124px;background:#202020;border:1px solid #444;border-radius:14px;box-shadow:var(--shadow);padding:4px}
 #fly:before{content:"";position:absolute;inset:0 100% 0 -7px}
 #fly button{min-height:28px;padding:0 8px}
 .glass{background:#fff;color:#808080;border-radius:9999px;box-shadow:0 0 1.25px #0006,0 0 24px #0000001a,0 4px 12px #0000000f}
 .glass svg,dialog svg{color:inherit}
 #dock,#shade,#bottom,.drawer-tools{display:none}
 #assistant{position:fixed;bottom:16px;left:calc((100% + var(--host-width))/2);transform:translateX(-50%);display:flex;align-items:center;height:50px;width:min(376px,56vw);border-radius:28px;padding:0 11px;z-index:6;color:#606060;background:#fff;box-shadow:0 0 0 1px #00000014,0 10px 24px #00000014}
 #assistant>svg{margin-right:6px;color:#663cec}
 #assistant span{flex:1;min-width:0;padding-left:2px;overflow:hidden;white-space:nowrap;color:#757575;font-weight:400;letter-spacing:normal}
 #assistant i svg{color:inherit}
 #assistant i{display:grid;place-items:center;flex:none;width:28px;height:28px;margin-left:4px}
 #assistant span+i{margin-left:6px}
 #assistant hr{flex:none;width:1px;height:12px;margin:0 12px;border:0;background:#d0d0d0}
 #assistant hr+i{margin-left:0}
 dialog{--hover:#f1f1f1;position:fixed;width:min(640px,95vw);padding:12px;border:0;background:#fff;color:#161616;border-radius:20px;box-shadow:var(--shadow);margin:12vh auto auto}
 dialog[open],#fly{animation:appear .14s var(--e)}
 dialog::backdrop{background:#0007}
 @keyframes appear{from{opacity:0;transform:translateY(-5px) scale(.98)}}
 .line{display:flex;align-items:center;gap:8px;padding:0 8px}
 input{width:100%;min-width:0;outline:none}
 #commands{margin:auto;width:min(648px,96vw);height:min(480px,95dvh);padding:0;overflow:hidden;border-radius:24px;color:#101010;font-weight:400;box-shadow:0 2px 3px -1px #0001,0 4px 6px -2px #0001,0 8px 12px -4px #0001,0 16px 24px -6px #0001,0 32px 48px -8px #0001,0 0 0 1px #00000014}
 #commands[open]{display:flex;flex-direction:column;animation:open-search .3s ease-in-out}
 #commands::backdrop{background:rgb(0 0 0/.71);animation:dim .3s ease-in-out}
 @keyframes open-search{from{opacity:0;transform:scale(.96)}}
 @keyframes dim{from{opacity:0}}
 #commands .line{height:61px;padding:12px 40px 8px 12px;border-bottom:1px solid #f2f2f2;flex:none;margin-bottom:12px}
 #commands input{letter-spacing:inherit;font-feature-settings:"calt" 0!important;text-rendering:optimizeLegibility}
 #commands input::placeholder{color:#a6a6a6}
 #commands .line>svg{color:inherit}
 #exit{display:none}
 #scopes{display:flex;gap:8px;padding:0 12px 8px;overflow-x:auto;scrollbar-width:none;flex:none}
 #scopes button,#scope{width:auto;flex:none;min-height:20px;height:20px;padding:0 8px;font:400 13px/20px var(--admin-type);letter-spacing:-.13px;color:#101010;background:rgb(0 0 0/.05);border-radius:8px;corner-shape:superellipse(1.333)}
 #scope{padding-right:2px;gap:2px}
 #scope svg{color:inherit}
 @media(hover:hover){#scopes button:hover,#scope:hover{background:#00000014}}
 #results{padding:0 12px;flex:1;overflow:auto}
 #results:empty{display:grid;place-items:center;font:400 15px/22px var(--admin-type);letter-spacing:normal}
 #results:empty:after{content:attr(data-empty)}
 #commands small{border-top:1px solid #f2f2f2;display:flex;align-items:center;justify-content:end;gap:6px;color:#a6a6a6;min-height:49px;padding:8px 14px;font-size:12px;letter-spacing:normal}
 #commands kbd{margin:0;border-radius:4px;background:rgb(0 0 0/.08);color:#4a4a4a;text-align:center;width:20px;font:500 10px/16px var(--admin-type);padding:2px 4px}
 #results button{min-height:36px}#results button[aria-selected=true]{background:#eee}
 #leave{width:min(440px,93vw);padding:20px;margin:auto}
 h2,p{margin:0 0 12px}
 #leave .line{justify-content:end;padding:8px 0 0}
 #leave button{width:auto;box-shadow:0 0 0 1px #ddd;padding:0 14px;border-radius:20px}
 #lose{background:#b52619;color:#fff}
 output{position:fixed;bottom:84px;left:50%;transform:translateX(-50%);border-radius:16px;background:#252525;color:white;box-shadow:var(--shadow);z-index:20;padding:12px 20px;width:max-content;max-width:90vw}
 @media(max-width:767px){
 nav{width:min(calc(88vw + 4px),364px);opacity:0;pointer-events:none;transition:opacity .4s var(--e),visibility 0s linear .4s;padding:0 16px 0 12px;visibility:hidden}
 :host([drawer]) nav{opacity:1;visibility:visible;pointer-events:auto;transition-delay:0s}
 #rail>button{translate:-60px;opacity:0;filter:blur(2px);transition:translate .4s var(--e),opacity .4s var(--e),filter .4s var(--e)}
 :host([drawer]) #rail>button{filter:blur(0px);translate:0;opacity:1;transition-delay:calc(var(--position)*10ms)}
 header{min-height:72px}header button,#settings,footer,#assistant{display:none}
 #search{width:100%;min-height:44px;margin:0 0 10px;font-size:13px;gap:6px}
 #search kbd{display:none}
 nav button{min-height:44px;font-size:15px;line-height:22px;gap:10px;border-radius:18px}
 #rail>button:not([aria-current],[data-open]){color:#d0d0d0}
 .sub button{padding-left:38px}
 nav svg{width:20px;height:20px}
 .sub button.all{display:flex}
 nav [aria-current]{box-shadow:none;background:none}
 .sub button[aria-current]{background:#ffffff20}
 #bottom,.drawer-tools{display:flex;align-items:center;gap:8px;position:fixed;inset:auto 12px max(20px,env(safe-area-inset-bottom));z-index:12;justify-content:space-between;height:56px}
 #dock{flex:1;display:flex;gap:1px;padding:4px;max-width:320px}
 #bottom button,.drawer-tools button{height:56px;width:56px;justify-content:center;flex:none}
 #dock button{height:48px;flex:1;min-width:0;width:auto;border-radius:30px;padding:0}
 #dock [aria-current],#bottom>:last-child{color:#101010}#dock [aria-current]{background:#f0f0f0}
 .drawer-tools{display:none}
 :host([drawer]) .drawer-tools{display:flex;justify-content:center;left:0;right:0;max-width:514px;height:48px;pointer-events:none}
 .drawer-tools button{height:48px;width:48px;pointer-events:auto}
 .drawer-tools button{background:#383838;color:white;border-radius:30px}
 .drawer-tools button:first-child{width:auto;padding:0 18px;font-size:16px}
 #bottom{transition:opacity .4s var(--e),scale .4s var(--e),visibility 0s linear}
 :host([drawer]) #bottom{opacity:0;scale:.6;visibility:hidden;transition-delay:0s,0s,.4s}
 #shade{display:block;position:fixed;inset:0;left:min(calc(88vw + 4px),364px);background:black;z-index:10;opacity:0;pointer-events:none;border-radius:55px 0 0 55px;transition:opacity .4s var(--e)}
 :host([drawer]) #shade{opacity:.7;pointer-events:auto}
 #rail{margin-right:0;padding:0 10px 90px 0}
 #commands[open]{max-width:none;max-height:none;width:100vw;height:100dvh;border-radius:0;animation:none;padding-top:env(safe-area-inset-top)}
 #commands .line{height:48px;flex:none;margin:9px 68px 16px 16px;padding:0 12px;gap:8px}
 #commands .line,#exit{border:1px solid #f2f2f2;border-radius:999px;box-shadow:0 4px 16px rgb(10 10 10/.06)}
 #commands .line>svg{width:20px;height:18px}
 #exit{display:flex;align-items:center;justify-content:center;position:absolute;right:16px;top:calc(11px + env(safe-area-inset-top));width:44px;height:44px;padding:0}
 #exit svg{color:inherit}
 #scopes,#commands small{display:none}
 #results{padding:0 4px 16px}
 #results:empty{align-items:start;color:#4a4a4a;font-size:12px;line-height:18px}
 dialog{margin-top:8px}input{font-size:16px}#results button{min-height:44px}
 }
 :host([reduced]) *,:host([reduced]) dialog::backdrop{transition:none!important;animation:none!important}
 @media(prefers-reduced-motion:reduce){*,dialog::backdrop{transition:none!important;animation:none!important}}
 </style>
 <div id="shade"></div>
 <nav aria-label="Admin">
 <header><span id="brand">K</span><button id="collapse" aria-label="Collapse navigation">${icon("rail")}</button></header>
 <button id="search" aria-label="Search" aria-keyshortcuts="Control+k Meta+k">${icon("search")}<span>Search</span><kbd>Ctrl K</kbd></button>
 <div id="rail">
 ${groups.map(([k, t, kids]) => navItem(k, t, k === "orders" ? "<b>44</b>" : "") + (k === current ? subnav(k, t, kids) : "")).join("")}
 ${navItem("store", "Sales channels", chevron).replace("<button", '<button class="group"')}
 <div class="channel">${navItem("store", "Online Store", "", "tileStore")}${navItem("assist", "Agentic", "", "tileSpark")}${navItem("bank", "Point of Sale", pin, "tilePos")}</div>
 ${navItem("apps", "Apps", chevron).replace("<button", '<button class="group"')}
 <div class="channel">${navItem("apps", "Studio tools", pin, "tileApp")}</div>
 </div>
 <div id="settings">${navItem("settings", "Settings")}</div>
 <footer><button aria-label="Store"><em>KS</em><p>Keep Studio</p><b>dev</b></button><button aria-label="Notifications">${icon("bell")}</button></footer>
 </nav>
 <div id="fly" hidden></div>
 <div id="assistant">${icon("assist", 24)}<span>Work with Sidekick</span>${["plus", "mic", "audio"].map((k) => `<i>${icon(k)}</i>`).join("")}<hr><i>${icon("panel")}</i></div>
 <div id="bottom">
 <button class="glass" aria-label="Search">${icon("search")}</button>
 <div id="dock" class="glass">${["home", "orders", "products", "menu"].map((k, i) => `<button data-key="${k}" aria-label="${["Home", "Orders", "Products", "Menu"][i]}" ${k === current ? 'aria-current="page"' : ""}>${icon(k, 17)}</button>`).join("")}</div>
 <button class="glass" aria-label="Sidekick">${icon("assist", 22)}</button>
 </div>
 <div class="drawer-tools"><button data-key="settings">${icon("settings")}Settings</button><button id="shut" aria-label="Close navigation">${icon("close", 20)}</button></div>
 <dialog id="commands" aria-label="Search admin"><div class="line">${icon("search", 20)}<button id="scope" hidden><span></span>${icon("close")}</button><input type="search" placeholder="Search" aria-label="Search admin" role="combobox" aria-controls="results" aria-expanded="false" autofocus><button id="exit" aria-label="Close search">${icon("close", 28)}</button></div><div id="scopes">${["Apps", "Customers", "Orders", "Products", "Sales channels"].map((scope) => `<button aria-pressed="false">${scope}</button>`).join("")}</div><div id="results" role="listbox"></div><small>Open <kbd>⏎</kbd></small></dialog>
 <dialog id="leave" aria-labelledby="lose-title"><h2 id="lose-title">Discard changes?</h2><p>If you leave this page, your unsaved changes will be lost.</p><div class="line"><button autofocus id="stay">Keep editing</button><button id="lose">Discard changes</button></div></dialog>
 <output hidden></output>`;

  const style = document.createElement("style");
  style.textContent = `html:root{background:#0b0b0b}html{--host-width:220px}html[data-compact]{--host-width:60px}
 body{--gutter:var(--host-width);--rail:var(--host-width)}

 @media(min-width:768px){body{transition:margin-left .25s cubic-bezier(.2,.8,0,1)}}
 @media(max-width:767px){html{--host-width:0px;overflow-x:hidden}
 html::-webkit-scrollbar{width:11px;background:#fff}
 html::-webkit-scrollbar-thumb{border:2px solid #0000;border-radius:12px;background:#fff content-box}
 html:hover::-webkit-scrollbar-thumb{background-color:#8c8c8c}
 body{overflow-x:clip}
 html[data-search-open],body:has(admin-frame[drawer]){overflow:hidden}
 body[data-page=draft]{padding-bottom:108px}
 body[data-page=products] main{padding-bottom:110px}
 #summary{bottom:90px}
 }
 @media(prefers-reduced-motion:reduce){body{transition:none}}
`;
  document.head.append(style);

  const fly = get("#fly"),
    commands = get("#commands"),
    search = get("input"),
    results = get("#results"),
    leave = get("#leave");
  const toggle = get("#collapse"),
    menu = get('[data-key="menu"]');
  ui.querySelectorAll("#rail>button").forEach((b, i) => b.style.setProperty("--position", i));
  const content = [...document.body.children].filter((el) => el.matches("main,header"));
  const bridge = (name, detail = {}) =>
    frame.ownerDocument.dispatchEvent(new CustomEvent("admin:" + name, { detail, cancelable: true }));
  let timeout;
  function notify(message) {
    const toast = get("output");
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(timeout);
    timeout = setTimeout(() => (toast.hidden = true), 2500);
  }
  function layout(compact) {
    closeFly();
    html.toggleAttribute("data-compact", compact);
    frame.toggleAttribute("tight", compact);
    toggle.ariaLabel = compact ? "Expand navigation" : "Collapse navigation";
    toggle.title = toggle.ariaLabel;
    toggle.ariaExpanded = String(!compact);
  }
  function drawer(open) {
    if (open) bridge("overlay");
    frame.toggleAttribute("drawer", open);
    menu.ariaExpanded = String(open);
    get("#bottom").inert = open;
    get("nav").inert = mobile.matches && !open;
    for (const node of content) {
      node.inert = open;
      node.style.translate = open ? "min(calc(88vw + 4px),364px) 0" : "";
      node.style.borderRadius = open ? "55px 0 55px 55px" : "";
      node.style.transition = matchMedia("(prefers-reduced-motion:reduce)").matches
        ? "none"
        : "translate .4s cubic-bezier(.2,.8,0,1),border-radius .4s cubic-bezier(.2,.8,0,1)";
    }
    if (mobile.matches) (open ? get("#shut") : menu).focus({ preventScroll: true });
  }
  let folded = params.has("folded");
  function adaptShell() {
    if (frame.hasAttribute("drawer")) drawer(false);
    get("nav").inert = mobile.matches;
    layout(!mobile.matches && (small.matches || folded));
  }
  for (const query of [small, mobile]) query.addEventListener("change", adaptShell);
  toggle.addEventListener("click", () => {
    toggle.classList.remove("play");
    void toggle.offsetWidth;
    const next = !frame.hasAttribute("tight");
    if (!small.matches) folded = next;
    layout(next);
    toggle.classList.add("play");
  });
  for (const button of [get("#shut"), get("#shade")]) button.addEventListener("click", () => drawer(false));
  let origin, timer;
  function closeFly() {
    clearTimeout(timer);
    fly.hidden = true;
  }
  function openFly(button) {
    if (!frame.hasAttribute("tight")) return;
    const item = groups.find((row) => row[0] === button.dataset.key);
    if (!item || !item[2]) {
      closeFly();
      return;
    }
    clearTimeout(timer);
    origin = button;
    fly.innerHTML = navItem(...item.slice(0, 2)) + subnav(...item);
    fly.querySelector(".all")?.remove();
    fly.hidden = false;
    fly.style.top = Math.min(button.getBoundingClientRect().top, innerHeight - fly.offsetHeight - 8) + "px";
  }
  for (const button of ui.querySelectorAll("#rail>button")) {
    button.addEventListener("mouseenter", () => openFly(button));
    button.addEventListener("mouseleave", () => (timer = setTimeout(closeFly, 140)));
    button.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        openFly(button);
        if (!fly.hidden) fly.querySelector(".sub button").focus();
      }
    });
  }
  fly.addEventListener("mouseenter", () => clearTimeout(timer));
  fly.addEventListener("mouseleave", closeFly);
  ui.addEventListener("focusin", (e) => {
    if (e.target !== origin && !fly.contains(e.target)) closeFly();
  });
  document.addEventListener("pointerdown", (e) => {
    if (e.target !== frame) closeFly();
  });
  const routes = { products: "products.html", draft: "draft.html", orders: "draft.html" };
  function route(key) {
    if (commands.open) commands.close();
    if (frame.hasAttribute("drawer")) drawer(false);
    closeFly();
    const href = routes[key];
    if (!href) {
      notify("This section is outside the local example.");
      return;
    }
    if (href === routes[page]) return;
    if (frame.hasAttribute("dirty")) {
      leave.dataset.href = href;
      leave.showModal();
    } else navigate(href);
  }
  function navigate(href) {
    if (!bridge("navigate", { href, folded })) return;
    const target = new URL(href, location.href);
    if (params.has("font")) target.searchParams.set("font", params.get("font"));
    if (folded) target.searchParams.set("folded", "");
    location.assign(target);
  }
  get("#lose").addEventListener("click", () => {
    leave.close();
    navigate(leave.dataset.href);
  });
  get("#stay").addEventListener("click", () => leave.close());
  document.addEventListener("admin:dirty", (e) => frame.toggleAttribute("dirty", e.detail.dirty));
  document.addEventListener("admin:toast", (e) => notify(e.detail.message));
  const destinations = [
    ["products", "Products"],
    ["draft", "Create order", "orders"],
  ];
  let highlighted = 0;
  function paintResults() {
    const items = [...results.children];
    items.forEach((b, i) => (b.ariaSelected = String(i === highlighted)));
    search.ariaExpanded = String(items.length > 0);
    if (items.length) search.setAttribute("aria-activedescendant", items[highlighted].id);
    else search.removeAttribute("aria-activedescendant");
  }
  search.addEventListener("input", updateResults);
  function updateResults() {
    highlighted = 0;
    const term = search.value.trim().toLowerCase();
    const label = get("#scopes [aria-pressed=true]")?.textContent;
    const scope = label?.toLowerCase();
    get("#scopes").hidden = !!scope;
    get("#scope").hidden = !scope;
    get("#scope span").textContent = label ?? "";
    get("#scope").ariaLabel = label ? "Remove " + label : "";
    results.dataset.empty = term || scope ? "No results" : "Find anything in Keep Studio";
    results.innerHTML = destinations
      .filter(
        ([k, title, group = k]) => (term || scope) && (!scope || group === scope) && title.toLowerCase().includes(term),
      )
      .map(
        ([k, t, i = k]) => `<button role="option" id="to-${k}" data-key="${k}" tabindex="-1">${icon(i)}${t}</button>`,
      )
      .join("");
    paintResults();
  }
  function clearScope() {
    for (const button of scopes) button.ariaPressed = "false";
    updateResults();
    search.focus();
  }
  get("#scope").addEventListener("click", clearScope);
  search.addEventListener("keydown", (e) => {
    if (e.key === "Backspace" && !search.value && !get("#scope").hidden) {
      e.preventDefault();
      clearScope();
      return;
    }
    const n = results.childElementCount;
    if (!n) return;
    if (e.key === "Enter") results.children[highlighted].click();
    if (["ArrowDown", "ArrowUp"].includes(e.key)) {
      e.preventDefault();
      highlighted = (highlighted + n + (e.key === "ArrowUp" ? -1 : 1)) % n;
      paintResults();
      results.children[highlighted].scrollIntoView({ block: "nearest" });
    }
  });
  const scopes = ui.querySelectorAll("#scopes button");
  for (const button of scopes)
    button.addEventListener("click", () => {
      for (const option of scopes) option.ariaPressed = String(option === button && option.ariaPressed !== "true");
      updateResults();
      search.focus();
    });
  commands.addEventListener("beforetoggle", (event) => {
    html.toggleAttribute("data-search-open", event.newState === "open");
  });
  commands.addEventListener("click", (e) => {
    if (e.target !== commands) return;
    const r = commands.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) commands.close();
  });
  function openSearch() {
    if (document.querySelector("dialog[open]") || leave.open || commands.open) return;
    bridge("overlay");
    closeFly();
    for (const b of scopes) b.ariaPressed = "false";
    search.value = "";
    updateResults();
    commands.showModal();
  }
  get("#exit").addEventListener("click", () => commands.close());
  ui.addEventListener("click", (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    if (button.ariaLabel === "Search") return openSearch();
    if (button === menu) return drawer(true);
    if (e.pointerType === "touch" && button.matches("#rail>button") && frame.hasAttribute("tight")) {
      openFly(button);
      if (!fly.hidden) return;
    }
    if (button.dataset.key) return route(button.dataset.key);
    if (button.closest("footer,#bottom")) notify("This section is outside the local example.");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      openSearch();
    }
    if (e.key !== "Escape" || document.querySelector("dialog[open]")) return;
    if (commands.open || leave.open) {
      e.preventDefault();
      (commands.open ? commands : leave).close();
    } else if (frame.hasAttribute("drawer")) drawer(false);
    else if (!fly.hidden) {
      closeFly();
      origin.focus();
    }
  });
  adaptShell();
}
if (document.body.dataset.page) mountAdmin();
