"use client";

import { WidgetStyleContext } from "@reactedge/nextjs-adapter/client";
import type { ReactNode } from "react";

const styles = `
  :host {
    --widget-color-accent: var(--tc-action);
    --widget-color-text: var(--tc-text);
    --widget-color-border: var(--tc-border);
    --widget-font-family: var(--font-geist-sans), Arial, sans-serif;
  }
  .sellerSearchForm, .sellerSearchForm:has(~.sellerListing[open]) {
    display: flex;
    margin-bottom: 16px;
  }
  .sellerSearchForm > :is(input, select, button) {
    box-sizing: border-box;
    background: white;
    color: var(--tc-text);
    font: inherit;
    border: 1px solid var(--widget-color-border);
    border-radius: 9px;
    min-height: 46px;
  }
  .sellerSearchForm input { flex: 1 1 130px; min-width: 0; }
  .sellerSearchForm button {
    background: var(--widget-color-accent);
    color: white;
    font-weight: 600;
    flex-grow: 1;
  }
  .sellerSearchForm button:hover { background: var(--tc-action-hover); }
  .sellerMap { border-radius: 10px; overflow: hidden; }
  .sellerResults { grid-template-columns: 1fr; }
`;

export default function SellerFinderTheme({ children }: { children: ReactNode }) {
  return (
    <div className="tc-map">
      <WidgetStyleContext.Provider value={() => styles}>
        {children}
      </WidgetStyleContext.Provider>
    </div>
  );
}
