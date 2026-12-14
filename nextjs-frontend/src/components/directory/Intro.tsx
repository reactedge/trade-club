"use client";

import { ArrowRight, MapPin, Search } from "lucide-react";
import { useDirectory } from "./DirectoryProvider";

export default function Intro() {
  const { input, setInput, showResults } = useDirectory();

  return (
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
  );
}
