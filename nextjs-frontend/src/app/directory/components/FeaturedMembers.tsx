"use client";

import { ArrowUpRight, Bookmark } from "lucide-react";
import { toggleBookmark } from "../integrations/directoryEvents";
import { useDirectory } from "../context/DirectoryProvider";

// Original homepage selection for catalogues without verification data.
const originalMembers = new Set([
  "southern-cross-solar",
  "wesley-hayman",
  "david-carey-inspirecc",
  "french-tuition-hamworthy",
]);

export default function FeaturedMembers() {
  const { traders, saved, savedOnly } = useDirectory();
  const hasVerification = traders?.some(seller => seller.verified !== undefined);
  const members = traders?.filter(seller => hasVerification
    ? seller.verified === true && !seller.id.startsWith("demo-trader-")
    : originalMembers.has(seller.id)
  );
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
                <button
                  aria-label={`Save ${seller.name}`}
                  aria-pressed={bookmarked}
                  onClick={() => toggleBookmark(seller.id)}
                >
                  <Bookmark size={18} fill={bookmarked ? "currentColor" : "none"} aria-hidden />
                  {bookmarked ? "Saved" : "Save"}
                </button>
                {seller.website && /^https?:\/\//i.test(seller.website) && (
                  <a href={seller.website} target="_blank" rel="noopener noreferrer"
                    aria-label={`Website for ${seller.name}`}>
                    Website <ArrowUpRight size={16} aria-hidden />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
