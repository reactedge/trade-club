"use client";

import TraderPreview from "./TraderPreview";
import SavedTraders from "./SavedTraders";
import type { ReactNode } from "react";
import { useDirectory } from "../context/DirectoryProvider";

export default function DirectoryResults({ children }: { children: ReactNode }) {
  const { traders, bookmarksReady, savedOnly, temporary } = useDirectory();
  if (!traders) return (
    <form id="trades" action="/" role="alert">
      Trader directory unavailable. <button type="submit">Try again</button>
    </form>
  );
  if (!traders.length) return <p id="trades" role="status">No traders are available.</p>;
  if (!bookmarksReady) return <div id="trades"><TraderPreview traders={traders} /></div>;

  return (
    <div id="trades" tabIndex={-1}>
      <div id="saved" tabIndex={-1}>
        {temporary && (
          <p role="status">Browser storage is unavailable. Bookmarks will only last until you reload.</p>
        )}
        {savedOnly && <SavedTraders />}
      </div>
      {/* Keep the widget mounted so returning restores the same filtered results. */}
      <div hidden={savedOnly}>{children}</div>
    </div>
  );
}
