import { revalidateTag } from "next/cache";
import { Articles } from './collections/Articles'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import { migrations } from "./migrations";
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

function refreshPublicContent() {
  // Seed scripts outside Next do not have a request cache.
  try {
    revalidateTag("public-catalog", { expire: 0 });
  } catch (error) {
    console.warn("Public catalog will refresh on expiry", error instanceof Error ? error.message : error);
  }
}

for (const collection of [Media, Articles, Parts, Machines, Clients]) {
  collection.hooks ??= {};
  (collection.hooks.afterChange ??= []).push(refreshPublicContent);
  (collection.hooks.afterDelete ??= []).push(refreshPublicContent);
}

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Articles, Parts, Machines, Clients, Inquiries, InquiryFiles],
  onInit: async (payload) => {
    if (process.env.NODE_ENV !== 'production') return;

    const { totalDocs } = await payload.count({ collection: 'users' });
    if (totalDocs > 0) return;

    const email = process.env.PAYLOAD_ADMIN_EMAIL?.trim();
    const password = process.env.PAYLOAD_ADMIN_PASSWORD;
    if (!email || !password || password.length < 14) {
      throw new Error('Set PAYLOAD_ADMIN_EMAIL and a PAYLOAD_ADMIN_PASSWORD of at least 14 characters for the first startup.');
    }

    await payload.create({ collection: 'users', data: { email, password } });
  },
  editor: lexicalEditor(),
  serverURL: process.env.SITE_ORIGIN?.replace(/\/+$/, ''),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    prodMigrations: migrations,
    client: {
      url: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
  plugins: [],
})
