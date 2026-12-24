import ListingActions from "./ListingActions";
import type { Trader } from "../data/listings";
import UnverifiedBadge from "./UnverifiedBadge";

// SellerListing receives its first results via browser events after hydration.
export default function TraderPreview({ traders }: { traders: Trader[] }) {
  return (
    <section className="reactedge-sellerlisting" aria-label="Local traders">
      <ul className="sellerGrid">
        {traders.map(trader => (
          <li className="sellerCard" key={trader.id}>
            <span className="sellerCategory">{trader.category}</span>
            <h3>{trader.name}</h3>
            {trader.verified !== true && <UnverifiedBadge className="sellerBookmark" />}
            <p>{trader.description}</p>
            {trader.website && <a href={trader.website}>Visit {trader.name}</a>}
            <ListingActions trader={trader} />
          </li>
        ))}
      </ul>
    </section>
  );
}
