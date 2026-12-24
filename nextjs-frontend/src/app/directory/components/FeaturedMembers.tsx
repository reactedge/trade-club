"use client";

import ListingActions from "./ListingActions";
import { ArrowUpRight, Bookmark } from "lucide-react";
import { toggleBookmark } from "../integrations/directoryEvents";
import { useDirectory } from "../context/DirectoryProvider";
import UnverifiedBadge from "./UnverifiedBadge";

export default function FeaturedMembers() {
  const { traders, saved, savedOnly } = useDirectory();
  const members = traders?.filter(seller => seller.featured === true);
  if (savedOnly || !members?.length) return null;

  return (
    <section className="tc-featured" aria-labelledby="featured-title">
      <h2 id="featured-title">Featured members</h2>
      <div className="tc-cards">
        {members.map(seller => {
          const bookmarked = saved.some(item => item.id === seller.id);
          return (
            <article key={seller.id}>
              <strong>{seller.category}</strong>
              <h3>{seller.name}</h3>
              <p>{seller.description}</p>
              <div className="tc-member-actions">
                {seller.verified === true ? (
                  <button
                    aria-label={`Save ${seller.name}`}
                    aria-pressed={bookmarked}
                    onClick={() => toggleBookmark(seller.id)}
                  >
                    <Bookmark size={18} fill={bookmarked ? "currentColor" : "none"} aria-hidden />
                    {bookmarked ? "Saved" : "Save"}
                  </button>
                ) : <UnverifiedBadge />}
                {seller.website && /^https?:\/\//i.test(seller.website) && (
                  <a href={seller.website} target="_blank" rel="noopener noreferrer"
                    aria-label={`Website for ${seller.name}`}>
                    Website <ArrowUpRight size={16} aria-hidden />
                  </a>
                )}
              </div>
              <ListingActions trader={seller} />
            </article>
          );
        })}
      </div>
    </section>
  );
}
