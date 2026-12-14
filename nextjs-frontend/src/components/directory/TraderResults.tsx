"use client";

import { ArrowUpRight, Bookmark } from "lucide-react";
import { useDirectory } from "./DirectoryProvider";
import { listings } from "./listings";

export default function TraderResults() {
  const { query, savedOnly, saved, toggle, showResults } = useDirectory();

  const results = listings.filter(
    ({ trade, name, services, url, keywords }) => {
      if (savedOnly) return saved.has(url);
      const text = [trade, name, services, keywords, "Poole Dorset"]
        .join(" ")
        .toLowerCase();
      return query
        .toLowerCase()
        .split(/\s+/)
        .every((word) => text.includes(word.replace(/s$/, "")));
    },
  );

  return (
    <section id="results" tabIndex={-1} className="tc-results">
      <div className="tc-heading">
        <h2 aria-live="polite">
          {savedOnly
            ? "Saved traders"
            : query
              ? `Results for “${query}”`
              : "Local tradespeople"}
        </h2>
        {(savedOnly || query) && (
          <button onClick={() => showResults("")}>Show all</button>
        )}
      </div>
      {!results.length && (
        <p>
          {savedOnly
            ? "Use the bookmark on a listing to save it on this device."
            : "No matching traders. Try a trade like plumber or a service like fencing."}
        </p>
      )}
      <div className="tc-cards">
        {results.map(({ name, trade, services, url }) => (
          <article key={url}>
            <div className="tc-heading">
              <strong>{trade}</strong>
              <button
                aria-label={`Save ${name}`}
                aria-pressed={saved.has(url)}
                onClick={() => toggle(url)}
              >
                <Bookmark
                  size={21}
                  fill={saved.has(url) ? "currentColor" : "none"}
                />
              </button>
            </div>
            <h3>{name}</h3>
            <p>{services}</p>
            <a href={url}>
              Visit website <ArrowUpRight size={17} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
