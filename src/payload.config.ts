import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import { publishCatalog } from "./lib/publish-catalog";
import sharp from 'sharp'
import { Inquiries } from './collections/Inquiries'
import { InquiryFiles } from './collections/InquiryFiles'
import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Parts } from './collections/Parts'
import { Machines } from './collections/Machines'
import { Clients } from './collections/Clients'
const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, ...[Media, Parts, Machines, Clients].map((collection) => ({
    ...collection,
    hooks: {
      afterChange: [async ({ doc }) => { await publishCatalog(); return doc; }],
      afterDelete: [async ({ doc }) => { await publishCatalog(); return doc; }],
    },
  } satisfies import('payload').CollectionConfig)), Inquiries, InquiryFiles],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
    db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
  plugins: [],
})
