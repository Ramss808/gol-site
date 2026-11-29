import type { CollectionConfig } from 'payload'

export const Machines: CollectionConfig = {
  slug: 'machines',
  admin: { useAsTitle: 'name' },
  access: { read: () => true },
  fields: [
    { name: 'name', type: 'text', required: true, label: 'نام دستگاه' },
    { name: 'count', type: 'number', label: 'تعداد' },
    { name: 'summary', type: 'textarea', required: true, label: 'توضیح کوتاه' },
    { name: 'image', type: 'upload', relationTo: 'media', label: 'عکس' },
  ],
}