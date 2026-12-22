export type Part = {
  slug: string;
  category: string;
  name: string;
  summary: string;
  description: string;
  image?: string;
};

export const parts: Part[] = [
  {
    slug: "ball-valve-ball",
    category: "valves",
    name: "ساخت و بازسازی توپی بال ولو",
    summary: "ماشین‌کاری، سنگ‌زنی و لپینگ توپی شیر صنعتی (Ball Valve) تا سایز ۵۶ اینچ در مشهد. برای بررسی امکان بازسازی، عکس سطح توپی و نقشه قطعه را بفرستید.",
    description: "برای بررسی فنی، قطر توپی، کلاس فشار شیر، نوع پوشش و وضعیت سطح فعلی را در استعلام ذکر کنید.",
  },
  {
    slug: "pump-housing",
    category: "pump-parts",
    name: "هوزینگ پمپ",
    summary: "ساخت انواع هوزینگ پمپ با ماشینکاری دقیق.",
    description: "برای بررسی فنی، مدل پمپ، ابعاد نشیمن‌ها، جنس بدنه و محل اتصال را در استعلام ذکر کنید.",
  },
  {
    slug: "pump-impeller",
    category: "pump-parts",
    name: "ساخت پروانه پمپ صنعتی (ایمپلر)",
    summary: "ساخت ایمپلر از انواع فولادهای آلیاژی و زنگ‌نزن.",
    description: "برای بررسی فنی، مدل پمپ، قطر خارجی پروانه، جهت چرخش و نوع سیال را در استعلام ذکر کنید.",
  },
  {
    slug: "pump-shaft",
    category: "pump-parts",
    name: "ساخت شافت پمپ صنعتی",
    summary: "ساخت شافت پمپ بر اساس طول، قطر و تلرانس‌های نقشه.",
    description: "برای بررسی فنی، طول کل، قطر پله‌ها، تلرانس نشیمن یاتاقان و جنس شافت را در استعلام ذکر کنید.",
  },
  {
    slug: "stuffing-box-casing",
    category: "pump-parts",
    name: "استافینگ باکس و کیسینگ",
    summary: "ساخت مجموعه‌های استافینگ باکس و کیسینگ.",
    description: "برای بررسی فنی، مدل پمپ، قطر محور، ابعاد محفظه و نوع آب‌بندی را در استعلام ذکر کنید.",
  },
  {
    slug: "seat-ring",
    category: "valves",
    name: "سیت رینگ",
    summary: "سیت رینگ با آب‌بندی فلزی و تفلونی.",
    description: "برای بررسی فنی، سایز و کلاس شیر، جنس سیت، سیال و دمای کار را در استعلام ذکر کنید.",
  },
  {
    slug: "plunger",
    category: "precision-parts",
    name: "پلانجر",
    summary: "ساخت پلانجر برای تجهیزات فرآیندی.",
    description: "برای بررسی فنی، قطر و طول پلانجر، وضعیت سطح، فشار و سیال کاری را در استعلام ذکر کنید.",
  },
  {
    slug: "bush-sleeve",
    category: "pump-parts",
    name: "بوش و اسلیو",
    summary: "ساخت انواع بوش و اسلیو.",
    description: "برای بررسی فنی، قطر داخلی و خارجی، طول، تلرانس و شرایط روان‌کاری را در استعلام ذکر کنید.",
  },
  {
    slug: "alloy-springs",
    category: "springs",
    name: "فنرهای آلیاژی",
    summary: "فنرهای آلیاژی و سوپرآلیاژی از جمله اینکونل.",
    description: "برای بررسی فنی، قطر مفتول، قطر فنر، طول آزاد و بار در طول کاری را در استعلام ذکر کنید.",
  },
  {
    slug: "industrial-couplings",
    category: "coupling",
    name: "کوپلینگ صنعتی",
    summary: "ساخت انواع کوپلینگ صنعتی، از جمله کوپلینگ گیربکس هانسن.",
    description: "برای بررسی فنی، مدل کوپلینگ، قطر دو محور، ابعاد خار و دور کاری را در استعلام ذکر کنید.",
  },
];