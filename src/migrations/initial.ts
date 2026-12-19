import { sql, type MigrateDownArgs, type MigrateUpArgs } from "@payloadcms/db-sqlite";

const schema = [
  `CREATE TABLE "users_sessions" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" text PRIMARY KEY NOT NULL,
    "created_at" text,
    "expires_at" text NOT NULL,
    FOREIGN KEY ("_parent_id") REFERENCES "users"("id") ON UPDATE no action ON DELETE cascade
  )`,
  `CREATE TABLE "users" (
    "id" integer PRIMARY KEY NOT NULL,
    "updated_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
    "created_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
    "email" text NOT NULL,
    "reset_password_token" text,
    "reset_password_expiration" text,
    "salt" text,
    "hash" text,
    "reset_password_requested_at" text,
    "login_attempts" numeric DEFAULT 0,
    "lock_until" text
  )`,
  `CREATE TABLE "media" (
    "id" integer PRIMARY KEY NOT NULL,
    "alt" text NOT NULL,
    "updated_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
    "created_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
    "url" text,
    "thumbnail_u_r_l" text,
    "filename" text,
    "mime_type" text,
    "filesize" numeric,
    "width" numeric,
    "height" numeric,
    "focal_x" numeric,
    "focal_y" numeric
  )`,
  `CREATE TABLE "parts_specs" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" text PRIMARY KEY NOT NULL,
    "label" text NOT NULL,
    "value" text NOT NULL,
    FOREIGN KEY ("_parent_id") REFERENCES "parts"("id") ON UPDATE no action ON DELETE cascade
  )`,
  `CREATE TABLE "parts" (
    "id" integer PRIMARY KEY NOT NULL,
    "name" text NOT NULL,
    "slug" text NOT NULL,
    "category" text,
    "summary" text NOT NULL,
    "description" text,
    "image_id" integer,
    "updated_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
    "created_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
    FOREIGN KEY ("image_id") REFERENCES "media"("id") ON UPDATE no action ON DELETE set null
  )`,
  `CREATE TABLE "machines" (
    "id" integer PRIMARY KEY NOT NULL,
    "name" text NOT NULL,
    "count" numeric,
    "summary" text NOT NULL,
    "image_id" integer,
    "updated_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
    "created_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
    FOREIGN KEY ("image_id") REFERENCES "media"("id") ON UPDATE no action ON DELETE set null
  )`,
  `CREATE TABLE "clients" (
    "id" integer PRIMARY KEY NOT NULL,
    "name" text NOT NULL,
    "logo_id" integer,
    "order" numeric DEFAULT 100,
    "show_on_home" integer DEFAULT true,
    "updated_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
    "created_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
    FOREIGN KEY ("logo_id") REFERENCES "media"("id") ON UPDATE no action ON DELETE set null
  )`,
  `CREATE TABLE "inquiries" (
    "id" integer PRIMARY KEY NOT NULL,
    "name" text NOT NULL,
    "company" text,
    "phone" text NOT NULL,
    "email" text,
    "part_name" text,
    "message" text NOT NULL,
    "drawing_id" integer,
    "status" text DEFAULT 'new',
    "updated_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
    "created_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
    FOREIGN KEY ("drawing_id") REFERENCES "inquiry_files"("id") ON UPDATE no action ON DELETE set null
  )`,
  `CREATE TABLE "inquiry_files" (
    "id" integer PRIMARY KEY NOT NULL,
    "updated_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
    "created_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
    "url" text,
    "thumbnail_u_r_l" text,
    "filename" text,
    "mime_type" text,
    "filesize" numeric,
    "width" numeric,
    "height" numeric,
    "focal_x" numeric,
    "focal_y" numeric
  )`,
  `CREATE TABLE "payload_kv" (
    "id" integer PRIMARY KEY NOT NULL,
    "key" text NOT NULL,
    "data" text NOT NULL
  )`,
  `CREATE TABLE "payload_locked_documents" (
    "id" integer PRIMARY KEY NOT NULL,
    "global_slug" text,
    "updated_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
    "created_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  )`,
  `CREATE TABLE "payload_locked_documents_rels" (
    "id" integer PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" text NOT NULL,
    "users_id" integer,
    "media_id" integer,
    "parts_id" integer,
    "machines_id" integer,
    "clients_id" integer,
    "inquiries_id" integer,
    "inquiry_files_id" integer,
    FOREIGN KEY ("parent_id") REFERENCES "payload_locked_documents"("id") ON UPDATE no action ON DELETE cascade,
    FOREIGN KEY ("users_id") REFERENCES "users"("id") ON UPDATE no action ON DELETE cascade,
    FOREIGN KEY ("media_id") REFERENCES "media"("id") ON UPDATE no action ON DELETE cascade,
    FOREIGN KEY ("parts_id") REFERENCES "parts"("id") ON UPDATE no action ON DELETE cascade,
    FOREIGN KEY ("machines_id") REFERENCES "machines"("id") ON UPDATE no action ON DELETE cascade,
    FOREIGN KEY ("clients_id") REFERENCES "clients"("id") ON UPDATE no action ON DELETE cascade,
    FOREIGN KEY ("inquiries_id") REFERENCES "inquiries"("id") ON UPDATE no action ON DELETE cascade,
    FOREIGN KEY ("inquiry_files_id") REFERENCES "inquiry_files"("id") ON UPDATE no action ON DELETE cascade
  )`,
  `CREATE TABLE "payload_preferences" (
    "id" integer PRIMARY KEY NOT NULL,
    "key" text,
    "value" text,
    "updated_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
    "created_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  )`,
  `CREATE TABLE "payload_preferences_rels" (
    "id" integer PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" text NOT NULL,
    "users_id" integer,
    FOREIGN KEY ("parent_id") REFERENCES "payload_preferences"("id") ON UPDATE no action ON DELETE cascade,
    FOREIGN KEY ("users_id") REFERENCES "users"("id") ON UPDATE no action ON DELETE cascade
  )`,
  `CREATE TABLE "payload_migrations" (
    "id" integer PRIMARY KEY NOT NULL,
    "name" text,
    "batch" numeric,
    "updated_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
    "created_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  )`,
  `CREATE INDEX "users_sessions_order_idx" ON "users_sessions" ("_order")`,
  `CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" ("_parent_id")`,
  `CREATE INDEX "users_updated_at_idx" ON "users" ("updated_at")`,
  `CREATE INDEX "users_created_at_idx" ON "users" ("created_at")`,
  `CREATE UNIQUE INDEX "users_email_idx" ON "users" ("email")`,
  `CREATE INDEX "media_updated_at_idx" ON "media" ("updated_at")`,
  `CREATE INDEX "media_created_at_idx" ON "media" ("created_at")`,
  `CREATE UNIQUE INDEX "media_filename_idx" ON "media" ("filename")`,
  `CREATE INDEX "parts_specs_order_idx" ON "parts_specs" ("_order")`,
  `CREATE INDEX "parts_specs_parent_id_idx" ON "parts_specs" ("_parent_id")`,
  `CREATE UNIQUE INDEX "parts_slug_idx" ON "parts" ("slug")`,
  `CREATE INDEX "parts_image_idx" ON "parts" ("image_id")`,
  `CREATE INDEX "parts_updated_at_idx" ON "parts" ("updated_at")`,
  `CREATE INDEX "parts_created_at_idx" ON "parts" ("created_at")`,
  `CREATE INDEX "machines_image_idx" ON "machines" ("image_id")`,
  `CREATE INDEX "machines_updated_at_idx" ON "machines" ("updated_at")`,
  `CREATE INDEX "machines_created_at_idx" ON "machines" ("created_at")`,
  `CREATE INDEX "clients_logo_idx" ON "clients" ("logo_id")`,
  `CREATE INDEX "clients_updated_at_idx" ON "clients" ("updated_at")`,
  `CREATE INDEX "clients_created_at_idx" ON "clients" ("created_at")`,
  `CREATE INDEX "inquiries_drawing_idx" ON "inquiries" ("drawing_id")`,
  `CREATE INDEX "inquiries_updated_at_idx" ON "inquiries" ("updated_at")`,
  `CREATE INDEX "inquiries_created_at_idx" ON "inquiries" ("created_at")`,
  `CREATE INDEX "inquiry_files_updated_at_idx" ON "inquiry_files" ("updated_at")`,
  `CREATE INDEX "inquiry_files_created_at_idx" ON "inquiry_files" ("created_at")`,
  `CREATE UNIQUE INDEX "inquiry_files_filename_idx" ON "inquiry_files" ("filename")`,
  `CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" ("key")`,
  `CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" ("global_slug")`,
  `CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" ("updated_at")`,
  `CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" ("created_at")`,
  `CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" ("order")`,
  `CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" ("parent_id")`,
  `CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" ("path")`,
  `CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" ("users_id")`,
  `CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" ("media_id")`,
  `CREATE INDEX "payload_locked_documents_rels_parts_id_idx" ON "payload_locked_documents_rels" ("parts_id")`,
  `CREATE INDEX "payload_locked_documents_rels_machines_id_idx" ON "payload_locked_documents_rels" ("machines_id")`,
  `CREATE INDEX "payload_locked_documents_rels_clients_id_idx" ON "payload_locked_documents_rels" ("clients_id")`,
  `CREATE INDEX "payload_locked_documents_rels_inquiries_id_idx" ON "payload_locked_documents_rels" ("inquiries_id")`,
  `CREATE INDEX "payload_locked_documents_rels_inquiry_files_id_idx" ON "payload_locked_documents_rels" ("inquiry_files_id")`,
  `CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" ("key")`,
  `CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" ("updated_at")`,
  `CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" ("created_at")`,
  `CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" ("order")`,
  `CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" ("parent_id")`,
  `CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" ("path")`,
  `CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" ("users_id")`,
  `CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" ("updated_at")`,
  `CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" ("created_at")`,
];

export async function up({ db }: MigrateUpArgs) {
  for (const statement of schema) {
    await db.run(sql.raw(statement));
  }
}

export async function down({ db }: MigrateDownArgs) {
  await db.run(sql`DROP TABLE "payload_preferences_rels"`);
  await db.run(sql`DROP TABLE "payload_preferences"`);
  await db.run(sql`DROP TABLE "payload_locked_documents_rels"`);
  await db.run(sql`DROP TABLE "payload_locked_documents"`);
  await db.run(sql`DROP TABLE "payload_kv"`);
  await db.run(sql`DROP TABLE "inquiry_files"`);
  await db.run(sql`DROP TABLE "inquiries"`);
  await db.run(sql`DROP TABLE "clients"`);
  await db.run(sql`DROP TABLE "machines"`);
  await db.run(sql`DROP TABLE "parts"`);
  await db.run(sql`DROP TABLE "parts_specs"`);
  await db.run(sql`DROP TABLE "media"`);
  await db.run(sql`DROP TABLE "users"`);
  await db.run(sql`DROP TABLE "users_sessions"`);
}
