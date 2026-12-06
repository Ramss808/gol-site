import type { CollectionConfig } from 'payload'

export const Inquiries: CollectionConfig = {
  slug: 'inquiries',
  labels: { singular: 'درخواست استعلام', plural: 'درخواست‌های استعلام' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'company', 'phone', 'status', 'createdAt'],
    group: 'استعلام‌ها',
  },
  access: {
    read: ({ req }) => Boolean(req.user),
    create: () => false,
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'name', type: 'text', required: true, label: 'نام' },
    { name: 'company', type: 'text', label: 'شرکت' },
    { name: 'phone', type: 'text', required: true, label: 'شماره تماس' },
    { name: 'email', type: 'text', label: 'ایمیل' },
    { name: 'partName', type: 'text', label: 'قطعه‌ی مورد درخواست' },
    { name: 'message', type: 'textarea', required: true, label: 'شرح درخواست' },
        {
      name: 'drawing',
      type: 'upload',
      // @ts-expect-error payload-types.ts is outdated and does not know this collection yet
      relationTo: 'inquiry-files',
      label: 'فایل پیوست',
    },
    {
      name: 'status',
      type: 'select',
      label: 'وضعیت',
      defaultValue: 'new',
      options: [
        { label: 'جدید', value: 'new' },
        { label: 'در حال بررسی', value: 'review' },
        { label: 'پاسخ داده شد', value: 'done' },
      ],
      admin: { position: 'sidebar' },
    },
  ],
}