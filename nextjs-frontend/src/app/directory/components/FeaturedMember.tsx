import { ArrowUpRight, Bookmark, X } from "lucide-react";
import { useDirectory } from "../context/DirectoryProvider";
import type { Trader } from "../data/listings";
import { toggleBookmark } from "../integrations/directoryEvents";
import ListingActions from "./ListingActions";
import UnverifiedBadge from "./UnverifiedBadge";

export default function FeaturedMember({ seller }: { seller: Trader }) {
  const { saved } = useDirectory();
  const bookmarked = saved.some(item => item.id === seller.id);

  return (
    <article id={`featured-${seller.id}`} tabIndex={-1}>
      <a className="tc-featured-close" href="#categoryfeatured-title" aria-label="Close member details">
        <X aria-hidden size={20} />
      </a>
      <strong>{seller.category}</strong>
      <h3>{seller.name}</h3>
      {seller.description && <p>{seller.description}</p>}
      <div className="tc-member-actions">
        {seller.verified === true ? (
          <button aria-label={`Save ${seller.name}`} aria-pressed={bookmarked} onClick={() => toggleBookmark(seller.id)}>
            <Bookmark size={18} fill={bookmarked ? "currentColor" : "none"} aria-hidden />
            {bookmarked ? "Saved" : "Save"}
          </button>
        ) : <UnverifiedBadge />}
        {seller.website && /^https?:\/\//i.test(seller.website) && (
          <a href={seller.website} target="_blank" rel="noopener noreferrer" aria-label={`Website for ${seller.name}`}>
            Website <ArrowUpRight size={16} aria-hidden />
          </a>
        )}
      </div>
      <ListingActions trader={seller} />
    </article>
  );
}
