/* ========= config.js — ده الملف الوحيد اللي بيتعدل لكل عميل =========
   - النصوص: يا إما "نص" يا إما { ar: "...", en: "..." } لو المنيو بلغتين.
   - لحد 15 منتج. الصورة: image: "img/x.jpg"  (لو مفيش صورة، art بيرسم شكل).
   - رقم الواتساب بالكود الدولي من غير + : 2010xxxxxxxx
   - header: "stamp" (هدوم)، "bubble" (ميكب)، "arch" (عطور) — وكل ثيم بيتلون بالألوان اللي تحت. */
window.MENU = {
  sample: false,                       // true = يظهر سطر "نموذج تجريبي" تحت
  lang: "ar", langs: ["ar"],           // ["ar","en"] = يظهر زرار تبديل اللغة
  shop: "اسم المحل",
  tagline: "سطر واحد بيقول المحل بيبيع إيه ولمين",
  logo: null,                          // "logo.png" أو null = أول حرف من الاسم
  monogram: null,
  whatsapp: "2010XXXXXXXX",
  currency: "ج",
  info: ["🚚 الشحن ...", "💵 الدفع عند الاستلام"],
  // message: "أهلاً {shop}\nعايز {product}\n{optLine}السعر: {price}",   // اختياري: رسالة واتساب مخصوصة
  theme: {
    header: "stamp",
    bg: "#f3eadd", surface: "#fffaf2", ink: "#2b1d15", muted: "#8a7363",
    accent: "#c4532d", accentInk: "#fff7ef", tint: "#eadcc9", radius: "8px",
    // headerBg: "#...", headerInk: "#...",
    display: "Lalezar", body: "Tajawal"   // أي خط من Google Fonts
  },
  products: [
    { id: "p1", cat: "قسم 1", name: "اسم المنتج", price: 450, oldPrice: null, badge: "جديد",
      image: null, art: { shape: "tee", color: "#d8c09f" },
      options: { label: "المقاس", items: [{ label: "S" }, { label: "M" }, { label: "L", soldOut: true }] } },
    { id: "p2", cat: "قسم 2", name: "منتج بألوان", price: 220,
      art: { shape: "lipstick", color: "#7a1f3d" },
      options: { type: "swatch", label: "اللون", items: [{ label: "نبيتي", color: "#7a1f3d" }, { label: "أحمر", color: "#c3262f", price: 240 }] } }
  ]
};
