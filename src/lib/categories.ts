export type Category = {
  slug: string;
  title: string;
  englishTitle: string;
  items: string[];
  image?: string;
};

export const categories: Category[] = [
  {
    slug: "ball-valve",
    title: "توپی شیر",
    englishTitle: "Ball Valve Balls",
    items: [
      "خط کامل از سایز ۲ تا ۵۶ اینچ",
      "ماشین‌کاری کامل",
      "سنگ‌زنی",
      "لپینگ",
      "اورهال",
      "فولادهای دوپلکس و سوپردوپلکس، مونل (Monel) و هستلوی (Hastelloy)، حسب سفارش"
    ],
  },
  {
    slug: "pump-parts",
    title: "قطعات یدکی پمپ و پمپ‌های سانتریفیوژ",
    englishTitle: "Pump Spare Parts",
    items: [
      "ایمپلر",
      "دیفیوزر",
      "شافت پمپ",
      "بوش اسلیو",
      "بوش گرافیتی",
      "هوزینگ یاتاقان",
      "سیل هوزینگ",
      "رینگ استافینگ باکس",
      "آداپتور و دریوش",
      "و سایر قطعات",
    ],
  },
  {
    slug: "coupling",
    title: "قطعات انتقال قدرت و کوپلینگ",
    englishTitle: "Power Transmission & Coupling",
    items: [
      "انواع کوپلینگ",
      "کوپلینگ هانسن",
      "بوش کوپلینگ",
      "پین و فیوز مکانیکی",
      "لاستیک کوپلینگ NBR",
      "درایو شفت",
      "کرانویل و سایر قطعات",
    ],
  },
  {
    slug: "precision-parts",
    title: "قطعات ماشین‌کاری و قطعات سفارشی",
    englishTitle: "Precision Machined Parts",
    items: [
      "شافت و محور (طول بیشینه با شرکت تأیید شود)",
      "توپی و هاب",
      "رینگ و بوش",
      "گاید پین و استم",
      "آداپتور و دریوش",
      "قطعات طبق نقشه",
    ],
  },
  {
    slug: "sealing",
    title: "قطعات آب‌بندی و سیستم‌های سیلینگ",
    englishTitle: "Sealing Systems",
    items: [
      "انواع گسکت و اسپیرال واشر",
      "اورینگ",
      "رینگ استافینگ باکس",
      "بوش گرافیتی",
      "قطعات سیستم آب‌بندی",
    ],
  },
  {
    slug: "springs",
    title: "انواع فنرهای صنعتی",
    englishTitle: "Industrial Springs",
    items: [
      "فنر استیل",
      "فنر اینکونل",
      "فنر فولاد فنر",
      "فنر M040",
      "در سایزهای مختلف",
    ],
  },
  {
    slug: "coating",
    title: "پوشش‌دهی و عملیات سطحی",
    englishTitle: "Surface Coating & Finishing",
    items: [
      "آبکاری الکترولس نیکل (ENP)",
      "پوشش‌های سخت سطحی (نام دقیق با شرکت تأیید شود)",
      "عملیات لپینگ و سنگ‌زنی",
      "پرداخت سطوح",
    ],
  },
  {
    slug: "materials",
    title: "متریال و آلیاژهای قابل تأمین",
    englishTitle: "Materials & Alloys",
    items: [
      "استنلس استیل",
      "اینکونل",
      "M040",
      "فولاد فنر",
      "NBR و PTFE",
      "چدن و برنز",
    ],
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
const serviceSlugs = ["coating", "materials"];

export const productCategories = categories.filter(
  (c) => !serviceSlugs.includes(c.slug)
);