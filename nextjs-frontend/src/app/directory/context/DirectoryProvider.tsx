"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useBookmarks } from "../hooks/useBookmarks";
import { useDirectoryView } from "../hooks/useDirectoryView";
import type { Trader } from "../data/listings";

const empty: Trader[] = [];

function useDirectoryState(traders: Trader[] | null) {
  const bookmarks = useBookmarks(traders);
  const view = useDirectoryView(traders ?? empty);
  return { traders, ...bookmarks, ...view };
}

const DirectoryContext = createContext<ReturnType<typeof useDirectoryState> | null>(
  null,
);

export default function DirectoryProvider({ traders, children }: { traders: Trader[] | null; children: ReactNode }) {
  const state = useDirectoryState(traders);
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
