import { BookmarkMinus } from "lucide-react";
import type { Trader } from "../../data/listings";
import UnverifiedBadge from "../UnverifiedBadge";

type CardProps = {
  trader: Trader;
  onRemove: (id: string) => void;
};

export default function SavedTraderCard({ trader, onRemove }: CardProps) {
  return (
    <article>
      <strong>{trader.category}</strong>
      <h3>{trader.name}</h3>
      <UnverifiedBadge verified={trader.verified} />
      <p>{trader.description}</p>
      <button
        aria-label={`Remove ${trader.name} from saved traders`}
        onClick={() => onRemove(trader.id)}
      >
        <BookmarkMinus size={18} aria-hidden /> Remove
      </button>
      {trader.website && /^https?:\/\//i.test(trader.website) && (
        <a href={trader.website} target="_blank" rel="noopener noreferrer">
          Visit {trader.name}
        </a>
      )}
    </article>
  );
}
