/* نموذج: محل هدوم بنات (وهمي) */
window.MENU = {
  sample: true,
  lang: "ar", langs: ["ar", "en"],
  shop: { ar: "دولاب نُهى", en: "Noha's Closet" },
  tagline: { ar: "لبس بنات يتلبس كل يوم، من غير ما تلفّي المحلات", en: "Everyday girls' wear, without the mall run" },
  logo: null, monogram: { ar: "ن", en: "N" },
  whatsapp: "201063529309",
  currency: { ar: "ج", en: "EGP" },
  info: [
    { ar: "🚚 شحن لكل مصر 60ج", en: "🚚 Delivery all over Egypt, 60 EGP" },
    { ar: "💵 الدفع عند الاستلام", en: "💵 Cash on delivery" },
    { ar: "🔁 استبدال خلال 3 أيام", en: "🔁 3-day exchange" }
  ],
  theme: {
    header: "stamp",
    bg: "#f3eadd", surface: "#fffaf2", ink: "#2b1d15", muted: "#8a7363",
    accent: "#c4532d", accentInk: "#fff7ef", tint: "#eadcc9", radius: "8px",
    display: "Lalezar", body: "Tajawal", displayEn: "Lalezar", bodyEn: "DM Sans"
  },
  products: [
    { id: "linen", cat: { ar: "بلوزات", en: "Tops" }, name: { ar: "بلوزة كتان واسعة", en: "Loose linen top" },
      price: 450, badge: { ar: "الأكتر طلب", en: "Best seller" },
      art: { shape: "tee", color: "#d8c09f" }, tint: "#ece0cf",
      options: { label: { ar: "المقاس", en: "Size" }, items: [{ label: "S" }, { label: "M" }, { label: "L" }, { label: "XL" }] } },
    { id: "dress-midi", cat: { ar: "فساتين", en: "Dresses" }, name: { ar: "فستان ميدي مشجّر", en: "Floral midi dress" },
      price: 890, oldPrice: 1050,
      art: { shape: "dress", color: "#b5523b", accent: "#5b2418" }, tint: "#efd9cc",
      options: { label: { ar: "المقاس", en: "Size" }, items: [{ label: "S" }, { label: "M" }, { label: "L", soldOut: true }] } },
    { id: "wide", cat: { ar: "بناطيل", en: "Pants" }, name: { ar: "بنطلون ويد ليج", en: "Wide-leg pants" },
      price: 520, art: { shape: "pants", color: "#3d4a5c" }, tint: "#dfe2e4",
      options: { label: { ar: "المقاس", en: "Size" }, items: [{ label: "S" }, { label: "M" }, { label: "L" }, { label: "XL" }] } },
    { id: "hoodie", cat: { ar: "هوديز", en: "Hoodies" }, name: { ar: "هودي أوفر سايز", en: "Oversized hoodie" },
      price: 690, badge: { ar: "آخر 4 قطع", en: "Last 4" },
      art: { shape: "hoodie", color: "#9c9c72" }, tint: "#e6e4d3",
      options: { label: { ar: "المقاس", en: "Size" }, items: [{ label: "M" }, { label: "L" }, { label: "XL" }] } },
    { id: "basic-tee", cat: { ar: "بلوزات", en: "Tops" }, name: { ar: "تيشيرت قطن بيزك", en: "Basic cotton tee" },
      price: 280, art: { shape: "tee", color: "#6f8a73" }, tint: "#dde5da",
      options: { label: { ar: "المقاس", en: "Size" }, items: [{ label: "S" }, { label: "M" }, { label: "L" }, { label: "XL" }, { label: "XXL" }] } },
    { id: "dress-check", cat: { ar: "فساتين", en: "Dresses" }, name: { ar: "فستان صيفي كاروهات", en: "Gingham summer dress" },
      price: 750, art: { shape: "dress", color: "#7b8fb3", accent: "#2f3d5c" }, tint: "#dfe3ec",
      options: { label: { ar: "المقاس", en: "Size" }, items: [{ label: "S" }, { label: "M" }, { label: "L" }] } },
    { id: "mom-jeans", cat: { ar: "بناطيل", en: "Pants" }, name: { ar: "جينز مام فيت", en: "Mom-fit jeans" },
      price: 650, art: { shape: "pants", color: "#5a7aa6" }, tint: "#dde4ee",
      options: { label: { ar: "المقاس", en: "Size" }, items: [{ label: "28" }, { label: "30" }, { label: "32" }, { label: "34" }] } },
    { id: "zip-hoodie", cat: { ar: "هوديز", en: "Hoodies" }, name: { ar: "هودي بسوستة", en: "Zip hoodie" },
      price: 720, art: { shape: "hoodie", color: "#c98a7a" }, tint: "#f0dcd5",
      options: { label: { ar: "المقاس", en: "Size" }, items: [{ label: "M" }, { label: "L" }, { label: "XL" }] } },
    { id: "satin", cat: { ar: "بلوزات", en: "Tops" }, name: { ar: "بلوزة ستان", en: "Satin blouse" },
      price: 420, art: { shape: "tee", color: "#9c4f6b" }, tint: "#ecd8de",
      options: { label: { ar: "المقاس", en: "Size" }, items: [{ label: "S" }, { label: "M" }, { label: "L" }] } }
  ]
};
