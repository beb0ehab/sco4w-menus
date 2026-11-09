/* نموذج: محل ميكب (وهمي) — الألوان بتغيّر رسمة المنتج لما تختاري درجة */
window.MENU = {
  sample: true,
  lang: "ar", langs: ["ar", "en"],
  shop: { ar: "علبة روچ", en: "Rouge Box" },
  tagline: { ar: "ميكب على قد الإيد، بيوصلك لحد باب البيت", en: "Makeup that's easy on the wallet, delivered to your door" },
  logo: null, monogram: { ar: "ر", en: "R" },
  whatsapp: "201063529309",
  message: {
    ar: "أهلاً {shop} 👋\nعايز أطلب:\n▪️ {product}\n{optLine}▪️ السعر: {price}\n\nابعتولي تفاصيل التوصيل 🙏",
    en: "Hi {shop} 👋\nI'd like to order:\n▪️ {product}\n{optLine}▪️ Price: {price}\n\nPlease send me the delivery details 🙏"
  },
  currency: { ar: "ج", en: "EGP" },
  info: [
    { ar: "توصيل القاهرة والجيزة 45ج", en: "Cairo & Giza delivery 45 EGP" },
    { ar: "الأوردر يوصل في يومين", en: "Arrives in 2 days" },
    { ar: "اسألي على درجتك قبل ما تطلبي", en: "Ask us about your shade first" }
  ],
  theme: {
    header: "bubble",
    bg: "#fdf2f1", surface: "#ffffff", ink: "#3b1426", muted: "#9a6b7c",
    accent: "#b3245a", accentInk: "#fff", tint: "#f8dde0", radius: "26px",
    headerBg: "#f8dadd",
    display: "Lemonada", body: "Tajawal", displayEn: "Lemonada", bodyEn: "DM Sans"
  },
  products: [
    { id: "matte", cat: { ar: "شفايف", en: "Lips" }, name: { ar: "روچ مات بيثبت", en: "Long-wear matte lipstick" },
      price: 220, badge: { ar: "الأكتر طلب", en: "Best seller" },
      art: { shape: "lipstick", color: "#7a1f3d" }, tint: "#f6dde2",
      options: { type: "swatch", label: { ar: "الدرجة", en: "Shade" }, items: [
        { label: { ar: "نبيتي", en: "Wine" }, color: "#7a1f3d" },
        { label: { ar: "كشمير", en: "Cashmere" }, color: "#a95f55" },
        { label: { ar: "بينك نود", en: "Pink nude" }, color: "#d39a91" },
        { label: { ar: "أحمر", en: "Red" }, color: "#c3262f" } ] } },
    { id: "palette", cat: { ar: "عيون", en: "Eyes" }, name: { ar: "باليت ظلال 6 ألوان", en: "6-shade eye palette" },
      price: 480, oldPrice: 560,
      art: { shape: "palette", color: "#3b1426", colors: ["#efc9b4", "#c08a6e", "#7c4a36", "#e0a8ae", "#9c5679", "#4a2235"] }, tint: "#f3e1dc" },
    { id: "gloss", cat: { ar: "شفايف", en: "Lips" }, name: { ar: "جلوس لامع", en: "Shine gloss" },
      price: 160, art: { shape: "gloss", color: "#e58a9a" }, tint: "#fbe3e6",
      options: { type: "swatch", label: { ar: "الدرجة", en: "Shade" }, items: [
        { label: { ar: "شفاف وردي", en: "Clear pink" }, color: "#e58a9a" },
        { label: { ar: "خوخي", en: "Peach" }, color: "#eba07e" },
        { label: { ar: "توتي", en: "Berry" }, color: "#9b2d55" } ] } },
    { id: "blush", cat: { ar: "وش", en: "Face" }, name: { ar: "بلاشر بودرة", en: "Powder blush" },
      price: 210, art: { shape: "compact", color: "#e08b8b" }, tint: "#fde4e1",
      options: { type: "swatch", label: { ar: "الدرجة", en: "Shade" }, items: [
        { label: { ar: "وردي", en: "Rose" }, color: "#e08b8b" },
        { label: { ar: "مشمشي", en: "Apricot" }, color: "#e7a07a" },
        { label: { ar: "برونزي", en: "Bronze" }, color: "#b2704f" } ] } },
    { id: "mascara", cat: { ar: "عيون", en: "Eyes" }, name: { ar: "ماسكرا فوليوم", en: "Volume mascara" },
      price: 190, art: { shape: "gloss", color: "#2b1d24", accent: "#b3245a" }, tint: "#f1e2e6",
      note: { ar: "ضد المية", en: "Waterproof" } },
    { id: "concealer", cat: { ar: "وش", en: "Face" }, name: { ar: "كونسيلر خفيف", en: "Light concealer" },
      price: 240, art: { shape: "gloss", color: "#e3b896", accent: "#6b3a2a" }, tint: "#f7e6da",
      options: { type: "swatch", label: { ar: "الدرجة", en: "Shade" }, items: [
        { label: { ar: "فاتح", en: "Fair" }, color: "#efcbb0" },
        { label: { ar: "قمحي", en: "Medium" }, color: "#d9a882" },
        { label: { ar: "أسمر", en: "Tan" }, color: "#a87454" } ] } },
    { id: "powder", cat: { ar: "وش", en: "Face" }, name: { ar: "بودرة مضغوطة", en: "Pressed powder" },
      price: 260, art: { shape: "compact", color: "#e7c4a6", accent: "#b3245a" }, tint: "#f7e8e3" },
    { id: "liner", cat: { ar: "عيون", en: "Eyes" }, name: { ar: "قلم كحل", en: "Kohl liner" },
      price: 95, art: { shape: "pencil", color: "#1f1a1d", accent: "#3b1426" }, tint: "#efe1e5" }
  ]
};
