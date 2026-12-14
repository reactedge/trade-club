"use client";

import Link from "next/link";
import { Bookmark } from "lucide-react";
import { useDirectory } from "./DirectoryProvider";

function SavedButton() {
  const { saved, showResults } = useDirectory();

  return (
    <button onClick={() => showResults("", true)}>
      <Bookmark size={18} /> Saved
      {saved.size > 0 && " (" + saved.size + ")"}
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
        <Link href="/#trades">Browse trades</Link>
        <Link href="/#guide">How it works</Link>
        {directory ? <SavedButton /> : <Link className="tc-back" href="/">Directory</Link>}
      </nav>
    </header>
  );
}
