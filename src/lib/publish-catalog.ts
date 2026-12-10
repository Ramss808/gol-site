export async function publishCatalog() {
  const { CATALOG_REPOSITORY, CATALOG_DISPATCH_TOKEN } = process.env;
  if (!CATALOG_REPOSITORY || !CATALOG_DISPATCH_TOKEN) return;

  try {
    const response = await fetch(`https://api.github.com/repos/${CATALOG_REPOSITORY}/dispatches`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${CATALOG_DISPATCH_TOKEN}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ event_type: "catalog-updated" }),
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) console.error("Catalog publish dispatch failed:", response.status);
  } catch (error) {
    console.error("Catalog publish dispatch failed:", error);
  }
}
