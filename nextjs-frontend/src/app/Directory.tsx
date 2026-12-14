"use client";

import { useState, useSyncExternalStore } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Hammer,
  House,
  MapPin,
  PaintRoller,
  Search,
  Trees,
  Wrench,
  Zap,
} from "lucide-react";
import "./directory.css";

const listings = [
  {
    trade: "Plumbers",
    icon: Wrench,
    name: "Finch Plumbing",
    services: "Bathrooms, kitchens, boilers and central heating",
    url: "https://www.finch.limited/",
  },
  {
    trade: "Electricians",
    icon: Zap,
    name: "NCD Electrical",
    services: "Rewiring, sockets, lighting and electrical fault finding",
    url: "https://www.ncdelectrical.com/",
  },
  {
    trade: "Carpenters",
    icon: Hammer,
    name: "Poole Outbuildings & Carpentry Services",
    services: "Custom outbuildings, carpentry and woodwork",
    url: "https://www.pooleoutbuildings.co.uk/",
  },
  {
    trade: "Roofers",
    icon: House,
    name: "S Miller Roofing",
    services: "Pitched roofs, slating, tiling and leadwork",
    url: "https://www.rooferspoole.co.uk/",
  },
  {
    trade: "Decorators",
    keywords: "painter",
    icon: PaintRoller,
    name: "PM Decorating",
    services: "Painting, spray finishes and dustless sanding",
    url: "https://pmdecorating.com/",
  },
  {
    trade: "Landscapers",
    keywords: "landscaping gardener",
    icon: Trees,
    name: "SW Gardening",
    services: "Garden design, patios, paving, fencing and decking",
    url: "https://swgardening.co.uk/",
  },
];

const storageKey = "trader-club:saved";
function subscribe(refresh: () => void) {
  window.addEventListener(storageKey, refresh);
  return () => window.removeEventListener(storageKey, refresh);
}
function getSaved() {
  return localStorage.getItem(storageKey) || "";
}

export default function Directory() {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  const stored = useSyncExternalStore(subscribe, getSaved, () => "");
  const saved = new Set(stored.split("|").filter(Boolean));

  function toggle(url: string) {
    if (saved.has(url)) saved.delete(url);
    else saved.add(url);
    localStorage.setItem(storageKey, [...saved].join("|"));
    window.dispatchEvent(new Event(storageKey));
  }

  function showResults(value: string, shortlist = false) {
    setInput(value);
    setQuery(value.trim());
    setSavedOnly(shortlist);
    document.getElementById("results")?.focus();
  }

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
    <div className="tc-home" id="top">
      <link rel="icon" sizes="any" type="image/svg+xml" href="/trader.svg" />
      <header className="tc-wrap">
        <a href="#top" className="tc-brand">
          Trader<span>Club</span>
        </a>
        <nav>
          <a href="#trades">Browse trades</a>
          <a href="#guide">How it works</a>
          <button onClick={() => showResults("", true)}>
            <Bookmark size={18} /> Saved
            {saved.size > 0 && " (" + saved.size + ")"}
          </button>
        </nav>
      </header>
      <main>
        <section className="tc-hero">
          <div className="tc-wrap">
            <p className="tc-location">
              <MapPin size={18} /> Poole, Dorset
            </p>
            <h1>
              Find a local
              <br />
              tradesperson<span>.</span>
            </h1>
            <p>
              From small repairs to full renovations, find the right trade for
              your home.
            </p>
            <form
              role="search"
              onSubmit={(event) => {
                event.preventDefault();
                showResults(input);
              }}
            >
              <Search size={22} />
              <input
                aria-label="Trade, service or business"
                type="search"
                placeholder="Search trades or services"
                value={input}
                onChange={(event) => setInput(event.target.value)}
              />
              <button>
                Search <ArrowRight size={19} />
              </button>
            </form>
          </div>
        </section>
        <div className="tc-wrap">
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
          <section id="guide">
            <h2>How it works</h2>
            <p>
              Search by trade, job or business name. Bookmark traders to compare
              them on this device, then visit their websites to discuss your
              project and request quotes.
            </p>
          </section>
        </div>
      </main>
      <footer className="tc-wrap">© Trader Club · Poole, Dorset</footer>
    </div>
  );
}
