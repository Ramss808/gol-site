import { sql, type MigrateDownArgs, type MigrateUpArgs } from "@payloadcms/db-sqlite";
import { initialArticles } from "./initialArticles";

export async function up({ db }: MigrateUpArgs) {
  await db.run(sql`CREATE TABLE articles (
    id integer PRIMARY KEY NOT NULL, title text NOT NULL, slug text NOT NULL UNIQUE,
    topic text NOT NULL, summary text NOT NULL, image_id integer REFERENCES media(id) ON DELETE SET NULL,
    source_label text, source_url text, related text, status text DEFAULT 'draft' NOT NULL,
    updated_at text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
    created_at text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  )`);
  await db.run(sql`CREATE TABLE articles_sections (
    _order integer NOT NULL, _parent_id integer NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
    id text PRIMARY KEY NOT NULL, heading text NOT NULL, body text NOT NULL
  )`);
  await db.run(sql`CREATE INDEX articles_sections_parent_idx ON articles_sections (_parent_id)`);
  await db.run(sql`CREATE INDEX articles_status_idx ON articles (status, created_at)`);
  await db.run(sql`ALTER TABLE payload_locked_documents_rels ADD COLUMN articles_id integer REFERENCES articles(id) ON DELETE CASCADE`);
  await db.run(sql`CREATE INDEX payload_locked_documents_rels_articles_id_idx ON payload_locked_documents_rels (articles_id)`);
  for (const a of initialArticles) {
    await db.run(sql`INSERT INTO articles (title, slug, topic, summary, source_label, source_url, related, status)
      VALUES (${a.title}, ${a.slug}, ${a.topic}, ${a.summary}, ${a.sourceLabel}, ${a.sourceUrl}, ${a.related}, 'published')`);
    for (const [i, [heading, body]] of a.sections.entries()) {
      await db.run(sql`INSERT INTO articles_sections (_order, _parent_id, id, heading, body)
        SELECT ${i + 1}, id, lower(hex(randomblob(12))), ${heading}, ${body} FROM articles WHERE slug = ${a.slug}`);
    }
  }
}

export async function down({ db }: MigrateDownArgs) {
  await db.run(sql`DELETE FROM payload_locked_documents_rels WHERE articles_id IS NOT NULL`);
  await db.run(sql`DROP INDEX payload_locked_documents_rels_articles_id_idx`);
  await db.run(sql`ALTER TABLE payload_locked_documents_rels DROP COLUMN articles_id`);
  await db.run(sql`DROP TABLE articles_sections`);
  await db.run(sql`DROP TABLE articles`);
}
