/* نموذج: محل عطور وتركيبات (وهمي) — السعر بيتغير مع الحجم */
var SIZES = { label: { ar: "الحجم", en: "Size" }, items: [
  { label: { ar: "30 مل", en: "30 ml" }, price: 180 },
  { label: { ar: "50 مل", en: "50 ml" }, price: 280 },
  { label: { ar: "100 مل", en: "100 ml" }, price: 480 } ] };

window.MENU = {
  sample: true,
  lang: "ar", langs: ["ar", "en"],
  shop: { ar: "بيت المسك", en: "Bayt El Mesk" },
  tagline: { ar: "تركيبات بنعملها قدامك، وتفضل معاك طول اليوم", en: "Blends mixed to order, that last all day" },
  logo: null, monogram: { ar: "م", en: "M" },
  whatsapp: "201063529309",
  message: {
    ar: "أهلاً {shop} 👋\nعايز أطلب:\n▪️ {product}\n{optLine}▪️ السعر: {price}\n\nابعتولي تفاصيل التوصيل 🙏",
    en: "Hi {shop} 👋\nI'd like to order:\n▪️ {product}\n{optLine}▪️ Price: {price}\n\nPlease send me the delivery details 🙏"
  },
  currency: { ar: "ج", en: "EGP" },
  info: [
    { ar: "شحن لكل المحافظات", en: "Ships to every governorate" },
    { ar: "عيّنة 3 مل هدية مع كل أوردر", en: "Free 3 ml sample with every order" }
  ],
  theme: {
    header: "arch",
    bg: "#eee5d6", surface: "#fbf6ee", ink: "#1f2a24", muted: "#7b7a6a",
    accent: "#2f4a3a", accentInk: "#f3ead9", tint: "#e6dccb", radius: "18px",
    headerBg: "#2f4a3a", headerInk: "#f3ead9",
    display: "Aref Ruqaa", body: "IBM Plex Sans Arabic", displayEn: "Fraunces", bodyEn: "DM Sans"
  },
  products: [
    { id: "white-musk", cat: { ar: "حريمي", en: "Women" }, name: { ar: "مسك أبيض", en: "White Musk" },
      note: { ar: "ناعم ونضيف، زي الغسيل", en: "Soft and clean, like fresh laundry" },
      price: 180, badge: { ar: "الأكتر طلب", en: "Best seller" },
      art: { shape: "bottleRound", color: "#e9e4dc", accent: "#2f4a3a" }, tint: "#e7dfd1", options: SIZES },
    { id: "royal-oud", cat: { ar: "رجالي", en: "Men" }, name: { ar: "عود ملكي", en: "Royal Oud" },
      note: { ar: "تقيل ودافي، للسهرة", en: "Deep and warm, for evenings" },
      price: 180, art: { shape: "bottleSquare", color: "#5a2f22", accent: "#1f2a24" }, tint: "#e2d5c6", options: SIZES },
    { id: "taif-rose", cat: { ar: "حريمي", en: "Women" }, name: { ar: "ورد طائفي", en: "Taif Rose" },
      note: { ar: "ورد بلدي صريح", en: "Honest, full rose" },
      price: 180, art: { shape: "bottleTall", color: "#c46a72", accent: "#2f4a3a" }, tint: "#ecdcd6", options: SIZES },
    { id: "amber", cat: { ar: "رجالي", en: "Men" }, name: { ar: "عنبر وفانيليا", en: "Amber & Vanilla" },
      note: { ar: "حلو من غير ما يزيد", en: "Sweet, never too much" },
      price: 180, art: { shape: "bottleRound", color: "#b9773a", accent: "#3a2a20" }, tint: "#ecdfcc", options: SIZES },
    { id: "sandal", cat: { ar: "رجالي", en: "Men" }, name: { ar: "صندل وعسل", en: "Sandal & Honey" },
      price: 180, art: { shape: "bottleTall", color: "#8a6a45", accent: "#1f2a24" }, tint: "#e5dccb", options: SIZES },
    { id: "bakhoor", cat: { ar: "بخور ودهن عود", en: "Bakhoor & oils" }, name: { ar: "بخور معمول", en: "Maamoul bakhoor" },
      note: { ar: "علبة 50 جرام", en: "50 g box" },
      price: 220, art: { shape: "jar", color: "#7c4a2d", accent: "#2f4a3a" }, tint: "#e6d9c7" },
    { id: "oud-oil", cat: { ar: "بخور ودهن عود", en: "Bakhoor & oils" }, name: { ar: "دهن عود", en: "Oud oil" },
      price: 350, art: { shape: "vial", color: "#6e3b1f", accent: "#1f2a24" }, tint: "#e3d6c4",
      options: { label: { ar: "الكمية", en: "Amount" }, items: [
        { label: { ar: "3 مل", en: "3 ml" }, price: 350 },
        { label: { ar: "6 مل", en: "6 ml" }, price: 650 } ] } }
  ]
};
