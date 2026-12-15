import { useEffect, useMemo, useSyncExternalStore } from "react";
import {
  bookmarksAreTemporary,
  readBookmarks,
  subscribeToBookmarks,
  writeBookmarks,
} from "./bookmarkStorage";
import { connectBookmarks } from "./directoryEvents";
import { demoSellers } from "./listings";

function savedSellers(stored: string) {
  // Older bookmarks used website URLs.
  const keys = new Set(stored.split("|").filter(Boolean));
  return demoSellers.filter(
    ({ id, website }) => keys.has(id) || (website !== undefined && keys.has(website)),
  );
}

function updateBookmark(id: string, action: "toggle" | "remove") {
  if (!demoSellers.some(seller => seller.id === id)) return;
  const ids = new Set(savedSellers(readBookmarks()).map(seller => seller.id));
  if (action === "remove" || ids.has(id)) ids.delete(id);
  else ids.add(id);
  writeBookmarks(ids);
}

function removeBookmark(id: string) {
  updateBookmark(id, "remove");
}

export function useBookmarks() {
  const stored = useSyncExternalStore(subscribeToBookmarks, readBookmarks, () => null);
  const saved = useMemo(() => savedSellers(stored ?? ""), [stored]);

  useEffect(() => connectBookmarks(
    saved.map(seller => seller.id),
    id => updateBookmark(id, "toggle"),
  ), [saved]);

  return { saved, bookmarksReady: stored !== null, removeBookmark, temporary: saved.length > 0 && bookmarksAreTemporary() };
}
