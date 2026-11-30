const LANE_QUERY_KEYS = ["sklep", "domena", "kategoria", "pojemnosc", "cena_od", "cena_do"] as const;

/** True when the href needs the proxy rewrite onto a cached shop lane. */
export function isShopLaneEntryHref(href: string) {
  try {
    const url = new URL(href, "https://trzywiatry.local");
    if (url.pathname !== "/sklep") return false;
    return LANE_QUERY_KEYS.some((key) => url.searchParams.has(key));
  } catch {
    return false;
  }
}
