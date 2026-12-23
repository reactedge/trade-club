# Seller bookmarks

The directory stores seller IDs under `trader-club:saved` in local storage.
Keep IDs stable and unique across catalogue updates. IDs must not contain
`|`, which separates entries. The directory also reads older website URL
entries and converts them on the next change.

## SellerListing integration

Next.js owns storage and the Saved view. Use a SellerListing release that
supports the following window events.

| Event | Sender | CustomEvent detail |
| --- | --- | --- |
| `reactedge:request-bookmarks` | Widget on mount | None |
| `reactedge:bookmarks` | DirectoryProvider on mount, request or change | `{ sellerIds: string[] }` |
| `reactedge:bookmark-seller` | SellerListing or Featured members when a visitor toggles Save | `{ sellerId: string }` |

An empty array enables the controls when there are no bookmarks. The provider
looks up IDs in the full TradeHome catalogue so names and websites stay
current and filtering never hides a trader from Saved. Unknown IDs are ignored.

The Saved link on information pages opens `/#saved`. Opening `/#saved` reads this browser’s bookmarks. The link contains no seller
IDs. The listing stays mounted while hidden so Back to results preserves
the filter. A new finder search returns the visitor to the listing.

## Browser checks after a release

1. Filter by trade and save a seller. Check the pressed button and header count.
2. Open Saved and verify focus moves to `#saved`. Use Back to results and check that focus returns to `#trades` with the selected trade intact.
3. Save a second seller from another trade. Reload and verify both appear in Saved.
4. Open another tab and remove one bookmark there. Check both tabs update.
5. Remove the remaining bookmark. Check the empty message and return to the directory.
6. Repeat with browser storage blocked. Check the temporary storage notice
   and confirm bookmarks disappear on reload.
