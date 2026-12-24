"use client";

import { WidgetComponent } from "@reactedge/sellerlisting";
import { useEffect, useRef, useState } from "react";
import UnverifiedBadge from "../../directory/components/UnverifiedBadge";
import { useDirectory } from "../../directory/context/DirectoryProvider";
import type { Trader } from "../../directory/data/listings";
import { createPortal } from "react-dom";
import contract from "../contracts/sellerlisting.json";

function cardKey(name: string, category: string, website?: string) {
  return JSON.stringify([name, category, website ? new URL(website).href : ""]);
}

function useUnverifiedCards(traders: Trader[] | null) {
  const root = useRef<HTMLDivElement>(null);
  const [targets, setTargets] = useState<{ header: HTMLElement; label: string }[]>([]);

  useEffect(() => {
    const container = root.current;
    if (!container) return;

    const unverified = new Set<string>();
    const verified = new Set<string>();
    for (const trader of traders ?? []) {
      const key = cardKey(trader.name, trader.category, trader.website);
      (trader.verified === true ? verified : unverified).add(key);
    }

    // SellerListing 1.0 renders card markup but exposes no verification field or card slot.
    function refresh(listing: HTMLDivElement) {
      const headers = listing.querySelectorAll<HTMLElement>(".sellerCard > header");
      const next = Array.from(headers).flatMap(header => {
        const name = header.querySelector("h3")?.textContent?.trim();
        const category = header.querySelector(".sellerCategory")?.textContent?.trim();
        if (!name || !category) return [];
        const website = header.parentElement?.querySelector<HTMLAnchorElement>("a[href]")?.href;
        const key = cardKey(name, category, website);
        if (verified.has(key) && !unverified.has(key)) return [];
        const label = unverified.has(key) && !verified.has(key) ? "Unverified" : "Status unknown";
        return [{ header, label }];
      });
      setTargets(previous =>
        previous.length === next.length && previous.every(({ header, label }, index) => header === next[index].header && label === next[index].label)
          ? previous
          : next,
      );
    }

    const observer = new MutationObserver(() => refresh(container));
    observer.observe(container, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["href"],
    });
    const frame = requestAnimationFrame(() => refresh(container));
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [traders]);

  return { root, targets };
}

export default function SellerListing() {
  const { traders } = useDirectory();
  const { root, targets } = useUnverifiedCards(traders);

  return (
    <div ref={root}>
      <WidgetComponent contract={contract} />
      {targets.map(({ header, label }, index) =>
        createPortal(<UnverifiedBadge className="sellerBookmark" label={label} />, header, String(index)),
      )}
    </div>
  );
}
