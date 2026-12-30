// نماذج منظومات منشورة من السوق المحلي، وليست إثباتاً مستقلاً على تنفيذها ميدانياً.
const images = import.meta.glob(
  ["../assets/feature/*.{webp,wepb}", "../assest/feature/*.{webp,wepb}"],
  { eager: true, query: "?url", import: "default" }
);

const imageFor = (n) =>
  Object.entries(images).find(([path]) =>
    new RegExp(`/${n}\\.(webp|wepb)$`, "i").test(path)
  )?.[1] ?? "";

export const FEATURED_PROJECTS = [
  {
    id: "fiona-01",
    name: "منظومة بألواح Jinko",
    provider: "فيونا للطاقات المتجددة",
    type: "نموذج منظومة منشور",
    category: "ألواح شمسية + إنفرتر + بطارية",
    image: imageFor(1),
    inverter: "Golden Solar 6.2 kW",
    panels: "4 ألواح Jinko بقدرة 625 W للوح",
    battery: "Felicity — 100 Ah / 48 V",
    notes: "عدد الألواح وموديلها وقدرتها والإنفرتر والبطارية مذكورة في المنشور.",
  },
  {
    id: "fiona-02",
    name: "منظومة بألواح Longi",
    provider: "فيونا للطاقات المتجددة",
    type: "نموذج منظومة منشور",
    category: "منظومة متعددة الألواح والإنفرترات",
    image: imageFor(2),
    inverter: "2 × Golden Solar 6.2 kW",
    panels: "12 لوح Longi بقدرة 650 W للوح",
    battery: "Felicity FLA300-48",
    notes: "المنشور يذكر 12 لوحاً وإنفرترين وبطارية Felicity.",
  },
  {
    id: "pluto-01",
    name: "منظومة Onyxline مع Jinko",
    provider: "بلوتو للطاقة البديلة",
    type: "نموذج منظومة منشور",
    category: "إنفرتر + بطارية + ألواح",
    image: imageFor(3),
    inverter: "Onyxline 6 kW",
    panels: "ألواح Jinko بقدرة 625 W للوح",
    battery: "51.2 V / 280 Ah",
    notes: "عدد الألواح وكيمياء البطارية غير محددين في البيانات المسترجعة.",
  },
  {
    id: "pluto-02",
    name: "منظومة Onyxline ببطارية 100Ah",
    provider: "بلوتو للطاقة البديلة",
    type: "نموذج منظومة منشور",
    category: "إنفرتر + بطارية + ألواح",
    image: imageFor(4),
    inverter: "Onyxline 6 kW",
    panels: "ألواح Jinko بقدرة 620 W للوح",
    battery: "51.2 V / 100 Ah",
    notes: "عدد الألواح وكيمياء البطارية غير محددين في البيانات المسترجعة.",
  },
  {
    id: "seven-01",
    name: "تكوين 6000W",
    provider: "SEVEN Technology",
    type: "نموذج منظومة منشور",
    category: "إنفرتر مع بطارية LiFePO₄",
    image: imageFor(5),
    inverter: "6000 W",
    panels: "",
    battery: "LiFePO₄ — 5000 Wh",
    notes: "تفاصيل الألواح غير متوفرة في البيانات المسترجعة.",
  },
  {
    id: "seven-02",
    name: "تكوين 8000W",
    provider: "SEVEN Technology",
    type: "نموذج منظومة منشور",
    category: "إنفرتر مع بطارية LiFePO₄",
    image: imageFor(6),
    inverter: "8000 W",
    panels: "",
    battery: "LiFePO₄ — 15000 Wh",
    notes: "تفاصيل الألواح غير متوفرة في البيانات المسترجعة.",
  },
  {
    id: "seven-03",
    name: "تكوين 11000W",
    provider: "SEVEN Technology",
    type: "نموذج منظومة منشور",
    category: "إنفرتر مع بطارية LiFePO₄",
    image: imageFor(7),
    inverter: "11000 W",
    panels: "",
    battery: "LiFePO₄ — 16000 Wh",
    notes: "تفاصيل الألواح غير متوفرة في البيانات المسترجعة.",
  },
];

export default FEATURED_PROJECTS;
