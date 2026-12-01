import type { CollectionConfig } from 'payload'
import { categories } from '../lib/categories'
export const Parts: CollectionConfig = {
  slug: 'parts',
  admin: { useAsTitle: 'name' },
  access: { read: () => true },
  fields: [
    { name: 'name', type: 'text', required: true, label: 'نام قطعه' },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      label: 'آدرس (انگلیسی، بدون فاصله)',
    },
     {
      name: 'category',
      type: 'select',
      label: 'دسته‌بندی',
      options: categories.map((c) => ({ label: c.title, value: c.slug })),
    }
    ,
    { name: 'summary', type: 'textarea', required: true, label: 'توضیح کوتاه' },
    { name: 'description', type: 'textarea', label: 'توضیح کامل' },
    { name: 'image', type: 'upload', relationTo: 'media', label: 'عکس اصلی' },
    {
      name: 'specs',
      type: 'array',
      label: 'مشخصات فنی',
      fields: [
        { name: 'label', type: 'text', required: true, label: 'عنوان (مثلاً جنس)' },
        { name: 'value', type: 'text', required: true, label: 'مقدار' },
      ],
    },
  ],
}