"use client";

import { BookmarkMinus } from "lucide-react";
import type { ReactNode } from "react";
import { useDirectory } from "./DirectoryProvider";

export default function DirectoryResults({ children }: { children: ReactNode }) {
  const { savedOnly, saved, showSaved, removeBookmark, temporary } = useDirectory();
  return (
    <div id="trades" tabIndex={-1}>
      <div id="saved">
        {temporary && (
          <p role="status">Browser storage is unavailable. Bookmarks will only last until you reload.</p>
        )}
        {savedOnly && (
          <section className="tc-saved" aria-labelledby="saved-title">
            <div className="tc-heading">
              <h2 id="saved-title">Saved traders</h2>
              <button onClick={() => showSaved(false)}>Back to results</button>
            </div>
            <p role="status">
              {saved.length
                ? `${saved.length} ${saved.length === 1 ? "trader" : "traders"} saved in this browser.`
                : "No saved traders yet. Select Save on a trader to add them here."}
            </p>
            <div className="tc-cards">
              {saved.map(seller => (
                <article key={seller.id}>
                  <strong>{seller.category}</strong>
                  <h3>{seller.name}</h3>
                  <p>{seller.description}</p>
                  <button
                    aria-label={`Remove ${seller.name} from saved traders`}
                    onClick={() => removeBookmark(seller.id)}
                  >
                    <BookmarkMinus size={18} aria-hidden /> Remove
                  </button>
                  {seller.website && /^https?:\/\//i.test(seller.website) && (
                    <a href={seller.website} target="_blank" rel="noopener noreferrer">
                      Visit {seller.name}
                    </a>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
      {/* Keep the widget mounted so returning restores the same filtered results. */}
      <div hidden={savedOnly}>{children}</div>
    </div>
  );
}
