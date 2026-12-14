import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="tc-wrap">
      <span>© Trader Club · Poole, Dorset</span>
      <nav aria-label="Footer">
        <Link href="/contact">Contact</Link>
        <Link href="/privacy">Privacy policy</Link>
      </nav>
    </footer>
  );
}
