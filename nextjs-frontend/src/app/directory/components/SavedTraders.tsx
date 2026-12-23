import { useDirectory } from "../context/DirectoryProvider";
import SavedTraderCard from "./SavedTraders/SavedTraderCard";

export default function SavedTraders() {
  const { saved, showSaved, removeBookmark } = useDirectory();
  return (
    <section className="tc-saved" aria-labelledby="saved-title">
      <div className="tc-heading">
        <h2 id="saved-title">Saved traders</h2>
        <button onClick={() => showSaved(false)}>Back to results</button>
      </div>
      <p role="status">
        {saved.length
          ? `${saved.length} ${saved.length === 1 ? "trader" : "traders"} saved in this browser.`
          : "No saved traders yet. Select Save on a trader to add them here."}
      </p>
      <div className="tc-cards">
        {saved.map(trader => (
          <SavedTraderCard key={trader.id} trader={trader} onRemove={removeBookmark} />
        ))}
      </div>
    </section>
  );
}
