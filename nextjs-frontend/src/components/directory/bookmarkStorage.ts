import { createBrowserStorage } from "@/lib/browserStorage";

const storage = createBrowserStorage("trader-club:saved", "");

export const subscribeToBookmarks = storage.subscribe;
export const bookmarksAreTemporary = storage.isTemporary;

export function readBookmarks() {
  return storage.read() ?? "";
}

export function writeBookmarks(ids: Set<string>) {
  storage.write([...ids].join("|"));
}
