import type { Trader } from "../data/listings";
import { useEffect, useSyncExternalStore } from "react";
import { connectSellerResults } from "../integrations/directoryEvents";

function subscribeToView(refresh: () => void) {
  window.addEventListener("hashchange", refresh);
  return () => window.removeEventListener("hashchange", refresh);
}

function isSavedView() {
  return window.location.hash === "#saved";
}

function showSaved(only: boolean) {
  const target = only ? "saved" : "trades";
  window.location.hash = target;
  const results = document.getElementById(target);
  results?.focus({ preventScroll: true });
  results?.scrollIntoView();
}

export function useDirectoryView(traders: Trader[]) {
  const savedOnly = useSyncExternalStore(subscribeToView, isSavedView, () => false);

  useEffect(() => connectSellerResults(traders, () => {
    if (isSavedView()) window.location.hash = "trades";
  }), [traders]);

  return { savedOnly, showSaved };
}
