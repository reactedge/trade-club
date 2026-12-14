"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { demoSellers } from "./listings";

const storageKey = "trader-club:saved";

let temporarySaved: string | undefined;

function subscribe(refresh: () => void) {
  window.addEventListener(storageKey, refresh);
  window.addEventListener("storage", refresh);
  return () => {
    window.removeEventListener(storageKey, refresh);
    window.removeEventListener("storage", refresh);
  };
}

function getSaved() {
  try {
    return temporarySaved ?? localStorage.getItem(storageKey) ?? "";
  } catch {
    return "";
  }
}

function savedSellers(stored: string) {
  // Older bookmarks used website URLs.
  const keys = new Set(stored.split("|").filter(Boolean));
  return demoSellers.filter(({ id, website }) => keys.has(id) || keys.has(website));
}

function updateBookmark(id: string, action: "toggle" | "remove") {
  const ids = new Set(savedSellers(getSaved()).map(seller => seller.id));
  if (action === "remove" || ids.has(id)) ids.delete(id);
  else ids.add(id);
  const value = [...ids].join("|");
  try {
    localStorage.setItem(storageKey, value);
    temporarySaved = undefined;
  } catch {
    temporarySaved = value;
  }
  window.dispatchEvent(new Event(storageKey));
}

function subscribeToView(refresh: () => void) {
  window.addEventListener("hashchange", refresh);
  return () => window.removeEventListener("hashchange", refresh);
}

function useDirectoryState() {
  const savedOnly = useSyncExternalStore(
    subscribeToView,
    () => window.location.hash === "#saved",
    () => false,
  );
  const stored = useSyncExternalStore(subscribe, getSaved, () => "");
  const saved = useMemo(() => savedSellers(stored), [stored]);

  useEffect(() => {
    function publishBookmarks() {
      window.dispatchEvent(new CustomEvent("reactedge:bookmarks", {
        detail: { sellerIds: saved.map(seller => seller.id) },
      }));
    }
    function onToggle(event: Event) {
      if (!(event instanceof CustomEvent)) return;
      const id = event.detail?.sellerId;
      if (!demoSellers.some(seller => seller.id === id)) return;
      updateBookmark(id, "toggle");
    }
    window.addEventListener("reactedge:request-bookmarks", publishBookmarks);
    window.addEventListener("reactedge:bookmark-seller", onToggle);
    publishBookmarks();
    return () => {
      window.removeEventListener("reactedge:request-bookmarks", publishBookmarks);
      window.removeEventListener("reactedge:bookmark-seller", onToggle);
    };
  }, [saved]);

  useEffect(() => {
    // The finder only publishes after a search. Seed the listing regardless
    // of which widget mounts first, then let the finder handle replays.
    const initialResults = { sellers: demoSellers };
    function publishInitialResults() {
      window.dispatchEvent(new CustomEvent("reactedge:seller-results", {
        detail: initialResults,
      }));
    }
    function onResults(event: Event) {
      if (!(event instanceof CustomEvent) || !Array.isArray(event.detail?.sellers)) return;
      if (event.detail === initialResults) return;
      window.removeEventListener("reactedge:request-seller-results", publishInitialResults);
      if (window.location.hash === "#saved") window.location.hash = "trades";
    }
    window.addEventListener("reactedge:seller-results", onResults);
    window.addEventListener("reactedge:request-seller-results", publishInitialResults);
    publishInitialResults();
    return () => {
      window.removeEventListener("reactedge:seller-results", onResults);
      window.removeEventListener("reactedge:request-seller-results", publishInitialResults);
    };
  }, []);

  function showSaved(only: boolean) {
    window.location.hash = only ? "saved" : "trades";
    const trades = document.getElementById("trades");
    trades?.focus({ preventScroll: true });
    trades?.scrollIntoView();
  }

  function removeBookmark(id: string) {
    updateBookmark(id, "remove");
  }

  return {
    savedOnly,
    saved,
    showSaved,
    removeBookmark,
    temporary: temporarySaved !== undefined && saved.length > 0,
  };
}

const DirectoryContext = createContext<ReturnType<typeof useDirectoryState> | null>(
  null,
);

export default function DirectoryProvider({ children }: { children: ReactNode }) {
  const state = useDirectoryState();
  return (
    <DirectoryContext.Provider value={state}>
      {children}
    </DirectoryContext.Provider>
  );
}

export function useDirectory() {
  const state = useContext(DirectoryContext);
  if (!state) throw new Error("useDirectory requires a DirectoryProvider");
  return state;
}
