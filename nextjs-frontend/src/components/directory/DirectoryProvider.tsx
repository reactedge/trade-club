"use client";

import {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

const storageKey = "trader-club:saved";

function subscribe(refresh: () => void) {
  window.addEventListener(storageKey, refresh);
  return () => window.removeEventListener(storageKey, refresh);
}

function getSaved() {
  return localStorage.getItem(storageKey) || "";
}

function useDirectoryState() {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  const stored = useSyncExternalStore(subscribe, getSaved, () => "");
  const saved = new Set(stored.split("|").filter(Boolean));

  function toggle(url: string) {
    if (saved.has(url)) saved.delete(url);
    else saved.add(url);
    localStorage.setItem(storageKey, [...saved].join("|"));
    window.dispatchEvent(new Event(storageKey));
  }

  function showResults(value: string, shortlist = false) {
    setInput(value);
    setQuery(value.trim());
    setSavedOnly(shortlist);
    document.getElementById("results")?.focus();
  }

  return { input, setInput, query, savedOnly, saved, toggle, showResults };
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
