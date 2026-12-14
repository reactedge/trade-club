"use client";

import { useDirectory } from "./DirectoryProvider";
import { listings } from "./listings";

export default function BrowseTrades() {
  const { query, showResults } = useDirectory();

  return (
    <section id="trades">
      <h2>Browse by trade</h2>
      <div className="tc-trades">
        {listings.map(({ trade, icon: Icon }) => (
          <button
            key={trade}
            onClick={() => showResults(trade)}
            aria-pressed={trade === query}
          >
            <Icon size={34} strokeWidth={1.7} />
            {trade}
          </button>
        ))}
      </div>
    </section>
  );
}
