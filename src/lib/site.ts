export const SITE_URL =
  (process.env.SITE_ORIGIN ?? process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");