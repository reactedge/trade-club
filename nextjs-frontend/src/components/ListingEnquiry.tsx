import Link from "next/link";
import { getTraders } from "@/app/directory/data/listings";
import ContentCard from "@/app/directory/components/ContentCard";
import InfoPage from "@/app/directory/components/InfoPage";
import ContactForm from "@/app/reactedge/widgets/ContactForm";
import "@/styles/directory/report.css";

type Props = { id: string | string[] | undefined; kind: "claim" | "report" };

export default async function ListingEnquiry({ id, kind }: Props) {
  const claim = kind === "claim";
  const traders = await getTraders().catch(() => null);
  const trader = traders?.find(item => item.id === id);

  return (
    <InfoPage>
      <div className="tc-copy tc-report-copy">
        <h1>{claim ? "Claim my business" : "Report an issue"}<span>.</span></h1>
        {trader ? (
          <>
            <p><strong>{trader.name}</strong><br />{trader.category}</p>
            <p>An administrator will review your {claim ? "claim" : "message"} before making any changes to this listing.</p>
          </>
        ) : (
          <p role="alert">{traders ? "We couldn’t find this listing." : "The directory is temporarily unavailable."}</p>
        )}
        <Link href="/#trades">Back to traders</Link>
      </div>
      {trader && (
        <ContentCard>
          <ContactForm key={`${kind}-${trader.id}`} listing={{ kind, id: trader.id, name: trader.name }} />
          <p className="tc-note">See how we handle your message in our <Link href="/privacy">privacy policy</Link>.</p>
        </ContentCard>
      )}
    </InfoPage>
  );
}
