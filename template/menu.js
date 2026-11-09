/* Sco4W — لينك منيو لمحلك
   المحرك ده مش محتاج يتلمس. كل التعديل بيبقى في config.js */
(function () {
  "use strict";
  var C = window.MENU;
  if (!C) { document.body.textContent = "config.js مش موجود"; return; }

  // ---------- اللغة ----------
  var langs = C.langs && C.langs.length ? C.langs : [C.lang || "ar"];
  var qs = new URLSearchParams(location.search);
  var saved = null;
  try { saved = localStorage.getItem("menu-lang"); } catch (e) {}
  var lang = qs.get("lang") || saved || C.lang || langs[0];
  if (langs.indexOf(lang) < 0) lang = langs[0];

  function t(v) {
    if (v == null) return "";
    if (typeof v === "object" && !Array.isArray(v)) return v[lang] != null ? v[lang] : (v.ar != null ? v.ar : (v.en || ""));
    return String(v);
  }

  var UI = {
    ar: {
      all: "الكل", order: "اطلب على واتساب", pick: "اختار {x} الأول",
      sample: "ده نموذج تجريبي — المحل والمنتجات والأسعار وهمية",
      by: "المنيو ده معمول بواسطة", toggle: "EN", choose: "اختار", from: "من",
      msg: "أهلاً {shop} 👋\nعايز أطلب:\n▪️ {product}\n{optLine}▪️ السعر: {price}\n\nلسه متاح؟"
    },
    en: {
      all: "All", order: "Order on WhatsApp", pick: "Pick a {x} first",
      sample: "Demo menu — the shop, products and prices are made up",
      by: "Menu made by", toggle: "عربي", choose: "Choose", from: "from",
      msg: "Hi {shop} 👋\nI'd like to order:\n▪️ {product}\n{optLine}▪️ Price: {price}\n\nIs it available?"
    }
  };
  var L = UI[lang] || UI.ar;
  var isRTL = lang === "ar";

  document.documentElement.lang = lang;
  document.documentElement.dir = isRTL ? "rtl" : "ltr";

  // ---------- الثيم ----------
  var th = C.theme || {};
  var root = document.documentElement.style;
  var map = { bg: "--bg", surface: "--surface", ink: "--ink", muted: "--muted", accent: "--accent",
              accentInk: "--accent-ink", tint: "--tint", line: "--line", radius: "--radius", headerBg: "--hdr-bg", headerInk: "--hdr-ink" };
  Object.keys(map).forEach(function (k) { if (th[k]) root.setProperty(map[k], th[k]); });
  var display = (!isRTL && th.displayEn) || th.display || "Tajawal";
  var body = (!isRTL && th.bodyEn) || th.body || "Tajawal";
  root.setProperty("--f-display", "'" + display + "', '" + body + "', system-ui, sans-serif");
  root.setProperty("--f-body", "'" + body + "', system-ui, sans-serif");
  var fams = [display, body].filter(function (f, i, a) { return a.indexOf(f) === i; })
    .map(function (f) { return "family=" + f.replace(/ /g, "+") + ":wght@400;500;700;800"; }).join("&");
  var link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?" + fams + "&display=swap";
  document.head.appendChild(link);
  document.body.className = "v-" + (th.header || "stamp");
  document.title = t(C.shop) + (C.tagline ? " — " + t(C.tagline) : "");
  if (th.bg) { var m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = th.headerBg || th.bg; }

  // ---------- أدوات ----------
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function money(n) {
    var cur = t(C.currency) || (isRTL ? "ج" : "EGP");
    return Number(n).toLocaleString("en-US") + " " + cur;
  }
  function fill(str, vars) { return str.replace(/\{(\w+)\}/g, function (_, k) { return vars[k] != null ? vars[k] : ""; }); }
  var phone = String(C.whatsapp || "").replace(/\D/g, "");

  // ---------- الهيدر ----------
  var hdr = el("header", "hdr");
  var top = el("div", "hdr__top");
  var logo = el("div", "logo");
  if (C.logo) { var img = el("img"); img.src = C.logo; img.alt = t(C.shop); logo.appendChild(img); }
  else logo.appendChild(el("span", "logo__mono", t(C.monogram) || t(C.shop).charAt(0)));
  top.appendChild(logo);
  if (langs.length > 1) {
    var other = langs[(langs.indexOf(lang) + 1) % langs.length];
    var lb = el("a", "lang", (UI[other] && UI[lang].toggle) || other);
    var u = new URL(location.href); u.searchParams.set("lang", other); lb.href = u.toString();
    lb.addEventListener("click", function () { try { localStorage.setItem("menu-lang", other); } catch (e) {} });
    top.appendChild(lb);
  }
  hdr.appendChild(top);
  hdr.appendChild(el("h1", "shop", t(C.shop)));
  if (C.tagline) hdr.appendChild(el("p", "tag", t(C.tagline)));
  if (C.info && C.info.length) {
    var ul = el("ul", "info");
    C.info.forEach(function (i) { ul.appendChild(el("li", null, t(i))); });
    hdr.appendChild(ul);
  }
  document.body.appendChild(hdr);

  // ---------- الأقسام ----------
  var products = (C.products || []).slice(0, 15);
  var cats = [];
  products.forEach(function (p) { var c = t(p.cat); if (c && cats.indexOf(c) < 0) cats.push(c); });
  var nav = el("nav", "cats");
  var grid = el("main", "grid");
  if (cats.length > 1) {
    [L.all].concat(cats).forEach(function (c, i) {
      var b = el("button", "cat" + (i === 0 ? " on" : ""), c);
      b.type = "button";
      b.addEventListener("click", function () {
        nav.querySelectorAll(".cat").forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on");
        grid.querySelectorAll(".card").forEach(function (card) {
          card.hidden = i !== 0 && card.dataset.cat !== c;
        });
      });
      nav.appendChild(b);
    });
    document.body.appendChild(nav);
  }

  // ---------- المنتجات ----------
  products.forEach(function (p, idx) {
    var card = el("article", "card");
    card.dataset.cat = t(p.cat);
    card.dataset.id = p.id || "p" + idx;

    var art = el("div", "art");
    if (p.tint) art.style.background = p.tint;
    var holder = el("div", "art__img");
    function drawArt(color) {
      if (p.image) { holder.innerHTML = ""; var im = el("img"); im.src = p.image; im.alt = t(p.name); im.loading = "lazy"; holder.appendChild(im); }
      else if (p.art && window.MenuArt) {
        var a = Object.assign({}, p.art); if (color) a.color = color;
        holder.innerHTML = window.MenuArt(a);
      }
    }
    art.appendChild(holder);
    if (p.badge) art.appendChild(el("span", "badge", t(p.badge)));
    card.appendChild(art);

    var bodyEl = el("div", "card__body");
    bodyEl.appendChild(el("h3", "name", t(p.name)));
    if (p.note) bodyEl.appendChild(el("p", "note", t(p.note)));
    var priceRow = el("div", "price");
    var fromTag = el("i", null, L.from);
    priceRow.appendChild(fromTag);
    var priceNow = el("b", null, money(p.price));
    priceRow.appendChild(priceNow);
    var old = null;
    if (p.oldPrice) { old = el("s", null, money(p.oldPrice)); priceRow.appendChild(old); }
    bodyEl.appendChild(priceRow);

    var opt = p.options;
    var items = opt && opt.items ? opt.items : [];
    var chosen = null;
    var optLabel = opt ? t(opt.label) : "";
    var chosenTxt = null;
    var varied = items.some(function (x) { return x.price != null && x.price !== p.price; });
    var minPrice = items.reduce(function (m, x) { return x.price != null ? Math.min(m, x.price) : m; }, p.price);

    if (items.length) {
      var head = el("div", "opts__head");
      head.appendChild(el("span", null, optLabel + ":"));
      chosenTxt = el("em", null, "—");
      head.appendChild(chosenTxt);
      bodyEl.appendChild(head);
      var box = el("div", "opts" + (opt.type === "swatch" ? " opts--sw" : ""));
      box.setAttribute("role", "radiogroup");
      box.setAttribute("aria-label", optLabel);
      items.forEach(function (it, j) {
        var b = el("button", "opt");
        b.type = "button";
        b.setAttribute("role", "radio");
        b.setAttribute("aria-checked", "false");
        b.setAttribute("aria-label", t(it.label));
        if (opt.type === "swatch") b.style.setProperty("--sw", it.color || "#ccc");
        else b.textContent = t(it.label);
        if (it.soldOut) { b.disabled = true; b.classList.add("out"); }
        b.addEventListener("click", function () {
          box.querySelectorAll(".opt").forEach(function (x) { x.setAttribute("aria-checked", "false"); });
          b.setAttribute("aria-checked", "true");
          chosen = it;
          card.classList.remove("need");
          update();
        });
        box.appendChild(b);
      });
      bodyEl.appendChild(box);
    }

    var order = el("a", "order", L.order);
    order.target = "_blank";
    order.rel = "noopener";
    var hint = el("p", "hint");
    bodyEl.appendChild(order);
    bodyEl.appendChild(hint);
    card.appendChild(bodyEl);

    function currentPrice() { return chosen && chosen.price != null ? chosen.price : p.price; }
    function update() {
      var price = currentPrice();
      fromTag.hidden = !(varied && !chosen);
      priceNow.textContent = money(varied && !chosen ? minPrice : price);
      if (old) old.hidden = chosen && chosen.price != null && chosen.price !== p.price;
      if (chosenTxt) chosenTxt.textContent = chosen ? t(chosen.label) : "—";
      if (opt && opt.type === "swatch") drawArt(chosen && chosen.color);
      hint.textContent = "";
      var ready = !items.length || chosen;
      if (!ready) { order.href = "#"; order.dataset.ready = "0"; return; }
      var tpl = t(C.message) || L.msg;
      var msg = fill(tpl, {
        shop: t(C.shop),
        product: t(p.name),
        optLine: chosen ? "▪️ " + optLabel + ": " + t(chosen.label) + "\n" : "",
        option: chosen ? t(chosen.label) : "",
        price: money(price)
      });
      order.href = "https://wa.me/" + phone + "?text=" + encodeURIComponent(msg);
      order.dataset.ready = "1";
    }
    order.addEventListener("click", function (e) {
      if (order.dataset.ready !== "1") {
        e.preventDefault();
        card.classList.remove("need"); void card.offsetWidth; card.classList.add("need");
        hint.textContent = fill(L.pick, { x: optLabel || L.choose });
      }
    });

    // اختيار واحد بس؟ يتعلم لوحده
    var avail = items.filter(function (x) { return !x.soldOut; });
    if (avail.length === 1) { chosen = avail[0]; var bi = items.indexOf(chosen); bodyEl.querySelectorAll(".opt")[bi].setAttribute("aria-checked", "true"); }
    drawArt(chosen && chosen.color);
    update();
    grid.appendChild(card);
  });
  document.body.appendChild(grid);

  // ---------- الفوتر ----------
  var ft = el("footer", "ft");
  if (C.sample) ft.appendChild(el("p", "ft__sample", L.sample));
  if (C.credit !== false) {
    var cr = el("p", "ft__by");
    cr.appendChild(document.createTextNode(L.by + " "));
    var a = el("a", null, "Sco4W");
    a.href = C.creditLink || "https://wa.me/201063529309";
    a.target = "_blank"; a.rel = "noopener";
    cr.appendChild(a);
    ft.appendChild(cr);
  }
  document.body.appendChild(ft);
})();
