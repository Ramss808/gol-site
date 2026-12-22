import type { CollectionConfig } from "payload";

export const Articles: CollectionConfig = {
  slug: "articles",
  labels: { singular: "مقاله", plural: "مقالات تخصصی" },
  admin: { useAsTitle: "title", defaultColumns: ["title", "topic", "status", "updatedAt"] },
  access: {
    read: ({ req }) => req.user ? true : { status: { equals: "published" } },
    create: ({ req }) => !!req.user,
    update: ({ req }) => !!req.user,
    delete: ({ req }) => !!req.user,
  },
  fields: [
    { name: "title", label: "عنوان مقاله", type: "text", required: true },
    {
      name: "slug", type: "text", required: true, unique: true, label: "نشانی کوتاه",
      admin: { description: "حروف کوچک انگلیسی، عدد و خط تیره، مثل cnc-cost. تغییر نشانی لینک قبلی را از کار می‌اندازد." },
      validate: (value: unknown) => typeof value === "string" && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value)
        ? true : "نشانی معتبر وارد کنید.",
    },
    { name: "topic", label: "موضوع", type: "text", required: true },
    { name: "summary", label: "چکیده و توضیح نتایج جست‌وجو", type: "textarea", required: true, maxLength: 280 },
    { name: "image", label: "تصویر اصلی", type: "upload", relationTo: "media" },
    {
      name: "sections", label: "بخش‌های مقاله", type: "array", minRows: 1, required: true,
      labels: { singular: "بخش", plural: "بخش‌ها" },
      fields: [
        { name: "heading", label: "میان‌تیتر", type: "text", required: true },
        { name: "body", label: "متن بخش", type: "textarea", required: true },
      ],
    },
    { name: "sourceLabel", type: "text", label: "نام منبع" },
    { name: "sourceUrl", type: "text", label: "پیوند منبع",
      validate: (v: unknown) => !v || (typeof v === "string" && URL.canParse(v) && new URL(v).protocol === "https:") || "نشانی باید با https:// شروع شود." },
    { name: "related", label: "خدمت مرتبط", type: "select", options: [
      { label: "قطعات شیرآلات صنعتی", value: "valves" },
      { label: "تراش و فرز", value: "precision-parts" },
      { label: "قطعات پمپ", value: "pump-parts" },
      { label: "خدمات ساخت و بازسازی", value: "services" },
      { label: "متریال و آلیاژها", value: "materials" },
    ] },
    { name: "status", label: "وضعیت انتشار", type: "select", required: true, defaultValue: "draft",
      admin: { position: "sidebar" },
      options: [{ value: "draft", label: "پیش‌نویس" }, { value: "published", label: "منتشر شده" }] },
  ],
};
