import Link from "next/link";
import { Flag, Store } from "lucide-react";
import type { Trader } from "../data/listings";
import "@/styles/directory/report.css";

export default function ListingActions({ trader }: { trader: Pick<Trader, "id" | "name"> }) {
  const query = `?trader=${encodeURIComponent(trader.id)}`;

  return (
    <div className="tc-listing-actions">
      <Link className="tc-report" href={`/report${query}`} prefetch={false} aria-label={`Report an issue with ${trader.name}`}>
        <Flag size={15} aria-hidden />
        Report an issue
      </Link>
      <Link className="tc-claim" href={`/claim${query}`} prefetch={false} aria-label={`Claim my business, ${trader.name}`}>
        <Store size={15} aria-hidden />
        Claim my business
      </Link>
    </div>
  );
}
