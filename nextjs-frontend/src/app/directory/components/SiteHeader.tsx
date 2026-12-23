import Link from "next/link";
import SavedButton from "./SiteHeader/SavedButton";

export default function SiteHeader({ directory = false }: { directory?: boolean }) {
  return (
    <header className="tc-wrap">
      <Link href={directory ? "#top" : "/"} className="tc-brand">
        Trader<span>Club</span>
      </Link>
      <nav aria-label="Main">
        {directory ? <a href="#trades">Browse services</a> : <Link href="/#trades">Browse services</Link>}
        <Link href="/#guide">How it works</Link>
        {directory ? <SavedButton /> : <Link className="tc-back" href="/#saved">Saved</Link>}
      </nav>
    </header>
  );
}
