const storageKey = "trader-club:saved";
let temporarySaved: string | undefined;

export function subscribeToBookmarks(refresh: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) refresh();
  }

  window.addEventListener(storageKey, refresh);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(storageKey, refresh);
    window.removeEventListener("storage", onStorage);
  };
}

export function readBookmarks() {
  try {
    return temporarySaved ?? localStorage.getItem(storageKey) ?? "";
  } catch {
    return "";
  }
}

export function bookmarksAreTemporary() {
  return temporarySaved !== undefined;
}

export function writeBookmarks(ids: Set<string>) {
  const value = [...ids].join("|");
  try {
    localStorage.setItem(storageKey, value);
    temporarySaved = undefined;
  } catch {
    temporarySaved = value;
  }
  // The browser only sends storage events to other tabs.
  window.dispatchEvent(new Event(storageKey));
}
