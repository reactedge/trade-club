import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="tc-wrap">
      <span>© Trader Club · Poole, Dorset</span>
      <small>Powered by <a href="https://www.reactedge.net/">ReactEdge</a></small>
      <nav aria-label="Footer">
        <Link href="/contact">Contact</Link>
        <Link href="/privacy">Privacy policy</Link>
      </nav>
    </footer>
  );
}
