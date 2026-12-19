"use client";

import Link from "next/link";
import { Bookmark } from "lucide-react";
import { bookmarkModel } from "../data/bookmarkModel";
import { useDirectory } from "../context/DirectoryProvider";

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
          <script dangerouslySetInnerHTML={{ __html: bookmarkModel.initialCountScript }} />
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
        {directory ? <a href="#trades">Browse services</a> : <Link href="/#trades">Browse services</Link>}
        <Link href="/#guide">How it works</Link>
        {directory ? <SavedButton /> : <Link className="tc-back" href="/">Directory</Link>}
      </nav>
    </header>
  );
}
