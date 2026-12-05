import type { CollectionConfig } from 'payload'

export const Clients: CollectionConfig = {
  slug: 'clients',
  labels: { singular: 'مشتری', plural: 'مشتریان' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'order', 'showOnHome'],
  },
  access: { read: () => true },
  defaultSort: 'order',
  fields: [
    { name: 'name', type: 'text', required: true, label: 'نام مجموعه' },
    { name: 'logo', type: 'upload', relationTo: 'media', label: 'لوگو' },
    {
      name: 'order',
      type: 'number',
      defaultValue: 100,
      label: 'ترتیب نمایش (عدد کمتر، زودتر)',
    },
    {
      name: 'showOnHome',
      type: 'checkbox',
      defaultValue: true,
      label: 'نمایش در صفحه‌ی اصلی',
    },
  ],
}