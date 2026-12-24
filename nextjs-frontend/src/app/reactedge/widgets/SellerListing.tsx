"use client";

import { WidgetComponent } from "@reactedge/sellerlisting";
import { useLayoutEffect, useRef, useState } from "react";
import ListingActions from "../../directory/components/ListingActions";
import UnverifiedBadge from "../../directory/components/UnverifiedBadge";
import { useDirectory } from "../../directory/context/DirectoryProvider";
import type { Trader } from "../../directory/data/listings";
import { createPortal } from "react-dom";
import contract from "../contracts/sellerlisting.json";

function cardKey(name: string, category: string, website?: string) {
  return JSON.stringify([name, category, website ? new URL(website).href : ""]);
}

function useListingCards(traders: Trader[] | null) {
  const root = useRef<HTMLDivElement>(null);
  const [targets, setTargets] = useState<{ header: HTMLElement; card: HTMLElement; trader?: Trader; label?: string }[]>([]);

  useLayoutEffect(() => {
    const container = root.current;
    if (!container) return;

    const byId = new Map(traders?.map(trader => [trader.id, trader]));
    const verified = new Set<string>();
    const unverified = new Set<string>();
    for (const trader of traders ?? []) {
      const key = cardKey(trader.name, trader.category, trader.website);
      (trader.verified === true ? verified : unverified).add(key);
    }
    let results = traders ?? [];

    // SellerListing 1.0 exposes no card slot or ID in the DOM. Its category
    // filter preserves result order, including for otherwise identical cards.
    function refresh(listing: HTMLDivElement) {
      const groups = new Map<string, Trader[]>();
      for (const trader of results) {
        const key = cardKey(trader.name, trader.category, trader.website);
        const group = groups.get(key) ?? [];
        group.push(trader);
        groups.set(key, group);
      }
      const headers = listing.querySelectorAll<HTMLElement>(".sellerCard > header");
      const next = Array.from(headers).flatMap(header => {
        const card = header.parentElement;
        const name = header.querySelector("h3")?.textContent?.trim();
        const category = header.querySelector(".sellerCategory")?.textContent?.trim();
        if (!card || !name || !category) return [];
        const website = card.querySelector<HTMLAnchorElement>(":scope > a[href]")?.href;
        const key = cardKey(name, category, website);
        const trader = groups.get(key)?.shift();
        let label: string | undefined;
        if (!trader || verified.has(key) === unverified.has(key)) label = "Status unknown";
        else if (unverified.has(key)) label = "Unverified";
        return [{ header, card, trader, label }];
      });
      setTargets(previous =>
        previous.length === next.length && previous.every(({ header, trader, label }, index) =>
          header === next[index].header && trader === next[index].trader && label === next[index].label)
          ? previous
          : next,
      );
    }

    function onResults(event: Event) {
      if (!(event instanceof CustomEvent) || !Array.isArray(event.detail?.sellers)) return;
      results = event.detail.sellers.flatMap((item: Trader) => byId.get(item?.id) ?? []);
    }
    window.addEventListener("reactedge:seller-results", onResults);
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
      window.removeEventListener("reactedge:seller-results", onResults);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [traders]);

  return { root, targets };
}

export default function SellerListing() {
  const { traders } = useDirectory();
  const { root, targets } = useListingCards(traders);

  return (
    <div ref={root}>
      <WidgetComponent contract={contract} />
      {targets.map(({ header, label }, index) =>
        label && createPortal(<UnverifiedBadge className="sellerBookmark" label={label} />, header, String(index)),
      )}
      {targets.map(({ card, trader }) => trader && createPortal(<ListingActions trader={trader} />, card, `report-${trader.id}`))}
    </div>
  );
}
