import type { CollectionConfig } from 'payload'

export const InquiryFiles: CollectionConfig = {
  slug: 'inquiry-files',
  labels: { singular: 'فایل پیوست', plural: 'فایل‌های پیوست' },
  admin: { group: 'استعلام‌ها' },
  access: {
    read: ({ req }) => Boolean(req.user),
    create: () => false,
    update: () => false,
    delete: ({ req }) => Boolean(req.user),
  },
  upload: { staticDir: process.env.GOL_DATA_DIR ? process.env.GOL_DATA_DIR + "/inquiry-files" : "inquiry-files" },
  fields: [],
}