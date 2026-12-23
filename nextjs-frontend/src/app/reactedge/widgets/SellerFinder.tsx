"use client";

import { Widget } from "@reactedge/sellerfinder";
import { WidgetComponent as Preview } from "@reactedge/sellerfinder/ssr";
import { useDirectory } from "@/app/directory/context/DirectoryProvider";
import settings from "../contracts/sellerfinder.json";
import WidgetHost from "../WidgetHost";

export default function SellerFinder({ styles }: { styles: string }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_API_KEY;
  const { traders } = useDirectory();
  if (!apiKey || !traders?.length) return <a href="#trades">Browse local traders</a>;
  const contract = {
    ...settings,
    data: {
      ...settings.data,
      sellers: traders.map(trader => ({
        ...trader,
        categories: trader.categories.filter(category => category.trim()),
      })),
    },
  };
  const runtime = { integrations: { googleMaps: { apiKey } } };

  function mount(container: HTMLDivElement) {
    Widget({ container, contract, runtime });
    const theme = document.createElement("style");
    theme.textContent = styles;
    container.shadowRoot?.append(theme);
  }

  return (
    <WidgetHost mount={mount} readySelector='.sellerSearchForm, [role="alert"], p[role="status"]'>
      <Preview contract={contract} />
    </WidgetHost>
  );
}
