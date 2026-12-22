export const SITE_URL =
  (process.env.SITE_ORIGIN ?? process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");
export const isLive = process.env.SITE_STATE === undefined
  ? SITE_URL === "https://gitisanatbozorgmehr.ir"
  : process.env.SITE_STATE === "live";
