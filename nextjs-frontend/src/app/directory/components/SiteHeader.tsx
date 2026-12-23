"use client";

import Link from "next/link";
import { Bookmark } from "lucide-react";
import { useDirectory } from "../context/DirectoryProvider";

function SavedButton() {
  const { savedCount, savedOnly, showSaved } = useDirectory();

  return (
    <button aria-pressed={savedOnly} onClick={() => showSaved(!savedOnly)}>
      <Bookmark size={18} /> Saved
      {savedCount > 0 && <span className="tc-saved-count">{savedCount}</span>}
    </button>
  );
}

export default function SiteHeader({ directory = false }: { directory?: boolean }) {
  return (
    <header className="tc-wrap">
      <Link href={directory ? "#top" : "/"} className="tc-brand">
        Trader<span>Club</span>
      </Link>
      <nav>
        {directory ? <a href="#trades">Browse services</a> : <Link href="/#trades">Browse services</Link>}
        <Link href="/#guide">How it works</Link>
        {directory ? <SavedButton /> : <Link className="tc-back" href="/">Directory</Link>}
      </nav>
    </header>
  );
}
