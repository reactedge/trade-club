import { ContactUs } from "@reactedge/nextjs-adapter/components";
import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import ContentCard from "./directory/ContentCard";

export default function Contact() {
  return (
    <>
      <div className="tc-copy">
        <p className="tc-location"><MapPin size={18} /> Poole, Dorset</p>
        <h1>Contact us<span>.</span></h1>
        <p>
          Want to list your business or spotted an out-of-date phone number?
          Send the Trader Club team a message.
        </p>
        <p>
          For a quote or a booking, visit the trader’s website and contact
          them directly.
        </p>
        <Link href="/#trades">Browse trades <ArrowRight size={18} /></Link>
      </div>
      <ContentCard>
        <ContactUs />
        <p className="tc-note">
          Read our <Link href="/privacy">privacy policy</Link> to see how we
          handle your message.
        </p>
      </ContentCard>
    </>
  );
}
