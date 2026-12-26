"use client";

import { WidgetComponent } from "@reactedge/categoryfeatured/ssr";
import "@reactedge/categoryfeatured/styles.css";
import { useEffect, useRef, useState } from "react";
import { useDirectory } from "../context/DirectoryProvider";
import FeaturedMember from "./FeaturedMember";
import "@/styles/directory/featured.css";

export default function FeaturedMembers() {
  const { traders, savedOnly } = useDirectory();
  const members = traders?.filter(seller => seller.featured === true);
  const root = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(false);

  useEffect(() => {
    const track = root.current?.querySelector<HTMLElement>(".categoryfeatured__track");
    if (!track) return;
    const observer = new ResizeObserver(() => setOverflow(track.scrollWidth > track.clientWidth));
    observer.observe(track);
    return () => observer.disconnect();
  }, [savedOnly, members?.length]);

  function browse(direction: number) {
    const track = root.current?.querySelector(".categoryfeatured__track");
    if (track) track.scrollBy({ left: direction * track.clientWidth, behavior: "smooth" });
  }

  if (savedOnly || !members?.length) return null;
  const cards = members.map(({ id, name }) => ({
    type: "cms",
    title: name,
    link: `#featured-${encodeURIComponent(id)}`,
    thumbnail: "/trader.svg",
  }));
  const contract = { data: { title: "Featured members", cards }, settings: { colour: "var(--tc-text)" } };

  return (
    <div className="tc-featured" ref={root}>
      {overflow && (
        <nav className="tc-featured-browse" aria-label="Browse featured members">
          <button type="button" aria-controls="categoryfeatured-list" aria-label="Previous members" onClick={() => browse(-1)}>‹</button>
          <button type="button" aria-controls="categoryfeatured-list" aria-label="More members" onClick={() => browse(1)}>›</button>
        </nav>
      )}
      <WidgetComponent contract={contract} />
      {members.map(seller => <FeaturedMember key={seller.id} seller={seller} />)}
    </div>
  );
}
