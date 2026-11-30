"use client";

import { useEffect } from "react";
import { isShopLaneEntryHref } from "@/lib/shop-catalog-href";

/**
 * Lane URLs stay /sklep?sklep=… in the address bar. proxy.ts rewrites them
 * to the cached /sklep/w/[lane] page, but that rewrite runs only on a document
 * request. Next.js <Link> updates the query on the hub and skips the server,
 * so the URL changes and "Wybierz półkę" stays until a manual refresh.
 */
export function ForceShopLaneLoad() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;
      if (!isShopLaneEntryHref(anchor.href)) return;
      // Pagination inside an open catalog already updates the grid in place.
      if (document.querySelector("[data-shop-lane]")) return;

      event.preventDefault();
      event.stopPropagation();
      window.location.assign(anchor.href);
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
