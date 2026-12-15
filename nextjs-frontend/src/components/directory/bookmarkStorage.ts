import { createBrowserStorage } from "@/lib/browserStorage";

export const bookmarkKey = "trader-club:saved";
const storage = createBrowserStorage(bookmarkKey, "");

export const subscribeToBookmarks = storage.subscribe;
export const bookmarksAreTemporary = storage.isTemporary;

export function readBookmarks() {
  return storage.read() ?? "";
}

export function writeBookmarks(ids: Set<string>) {
  storage.write([...ids].join("|"));
}
