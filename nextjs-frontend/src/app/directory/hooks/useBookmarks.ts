import { useCallback, useEffect, useMemo, useSyncExternalStore } from "react";
import type { Trader } from "../data/listings";
import { bookmarkKeys, bookmarkModel } from "../data/bookmarkModel";
import { connectBookmarks } from "../integrations/directoryEvents";

export function useBookmarks(traders: Trader[] | null) {
  const stored = useSyncExternalStore(
    bookmarkModel.subscribe,
    bookmarkModel.getSnapshot,
    bookmarkModel.getServerSnapshot,
  );
  const keys = useMemo(() => bookmarkKeys(stored), [stored]);
  const byId = useMemo(() => new Map(traders?.map(trader => [trader.id, trader])), [traders]);

  const resolve = useCallback((keys: Set<string>) => {
    // Only legacy website bookmarks require a catalogue scan.
    if ([...keys].some(key => /^https?:\/\//i.test(key))) {
      return (traders ?? []).filter(({ id, website, verified }) => verified === true && (keys.has(id) || (website && keys.has(website))))
        .map(trader => trader.id);
    }
    return [...keys].filter(id => byId.get(id)?.verified === true);
  }, [traders, byId]);

  const ids = useMemo(() => resolve(keys), [resolve, keys]);
  useEffect(() => connectBookmarks(ids, id => {
    if (byId.get(id)?.verified === true) bookmarkModel.update(id, "toggle", resolve);
  }), [byId, ids, resolve]);

  return {
    saved: ids.map(id => byId.get(id)!),
    savedCount: ids.length,
    bookmarksReady: stored !== null,
    removeBookmark: (id: string) => bookmarkModel.update(id, "remove", resolve),
    temporary: ids.length > 0 && bookmarkModel.isTemporary(),
  };
}
