"use client";

import Link from "next/link";
import { Bookmark } from "lucide-react";
import { bookmarkKey } from "./bookmarkStorage";
import { demoSellers } from "./listings";
import { useDirectory } from "./DirectoryProvider";

// Run while the header HTML is parsed, before React reads the bookmark store.
const sellerKeys = demoSellers.map(({ id, website }) => website ? [id, website] : [id]);
const initialCountScript = `
  try {
    const saved = new Set((localStorage.getItem(${JSON.stringify(bookmarkKey)}) || "").split("|"));
    const sellers = ${JSON.stringify(sellerKeys).replaceAll("<", "\\u003c")};
    const count = sellers.filter(keys => keys.some(key => saved.has(key))).length;
    if (count) document.currentScript.previousElementSibling.textContent = count;
  } catch {}
`;

function SavedButton() {
  const { saved, bookmarksReady, savedOnly, showSaved } = useDirectory();

  return (
    <button aria-pressed={savedOnly} onClick={() => showSaved(!savedOnly)}>
      <Bookmark size={18} /> Saved
      {bookmarksReady ? (
        saved.length > 0 && <span className="tc-saved-count">{saved.length}</span>
      ) : (
        <>
          <span className="tc-saved-count" suppressHydrationWarning>{""}</span>
          <script dangerouslySetInnerHTML={{ __html: initialCountScript }} />
        </>
      )}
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
        {directory ? <a href="#trades">Browse trades</a> : <Link href="/#trades">Browse trades</Link>}
        <Link href="/#guide">How it works</Link>
        {directory ? <SavedButton /> : <Link className="tc-back" href="/">Directory</Link>}
      </nav>
    </header>
  );
}
