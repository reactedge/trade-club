export function connectBookmarks(sellerIds: string[], toggle: (id: string) => void) {
  function publishBookmarks() {
    window.dispatchEvent(new CustomEvent("reactedge:bookmarks", {
      detail: { sellerIds },
    }));
  }

  function onToggle(event: Event) {
    if (event instanceof CustomEvent && typeof event.detail?.sellerId === "string") {
      toggle(event.detail.sellerId);
    }
  }

  window.addEventListener("reactedge:request-bookmarks", publishBookmarks);
  window.addEventListener("reactedge:bookmark-seller", onToggle);
  publishBookmarks();
  return () => {
    window.removeEventListener("reactedge:request-bookmarks", publishBookmarks);
    window.removeEventListener("reactedge:bookmark-seller", onToggle);
  };
}

export function connectSellerResults(onSearch: () => void) {
  function onResults(event: Event) {
    if (event instanceof CustomEvent && Array.isArray(event.detail?.sellers)) onSearch();
  }

  window.addEventListener("reactedge:seller-results", onResults);
  return () => window.removeEventListener("reactedge:seller-results", onResults);
}
