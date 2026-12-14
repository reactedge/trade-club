"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { demoSellers } from "./listings";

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
  const [finderActive, setFinderActive] = useState(true);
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
      setFinderActive(true);
      setSavedOnly(false);
      setQuery("");
      setInput("");
    }
    window.addEventListener("reactedge:seller-results", onResults);
    window.addEventListener("reactedge:request-seller-results", publishInitialResults);
    publishInitialResults();
    return () => {
      window.removeEventListener("reactedge:seller-results", onResults);
      window.removeEventListener("reactedge:request-seller-results", publishInitialResults);
    };
  }, []);
  const stored = useSyncExternalStore(subscribe, getSaved, () => "");
  const saved = new Set(stored.split("|").filter(Boolean));

  function toggle(url: string) {
    if (saved.has(url)) saved.delete(url);
    else saved.add(url);
    localStorage.setItem(storageKey, [...saved].join("|"));
    window.dispatchEvent(new Event(storageKey));
  }

  function showResults(value: string, shortlist = false) {
    setFinderActive(false);
    setInput(value);
    setQuery(value.trim());
    setSavedOnly(shortlist);
    document.getElementById("results")?.focus();
  }

  return { input, setInput, query, savedOnly, saved, toggle, showResults, finderActive };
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
