import type { Member } from "../data/readMembers";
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
  window.location.hash = only ? "saved" : "trades";
  const trades = document.getElementById("trades");
  trades?.focus({ preventScroll: true });
  trades?.scrollIntoView();
}

export function useDirectoryView(members: Member[]) {
  const savedOnly = useSyncExternalStore(subscribeToView, isSavedView, () => false);

  useEffect(() => connectSellerResults(members, () => {
    if (isSavedView()) window.location.hash = "trades";
  }), [members]);

  return { savedOnly, showSaved };
}
