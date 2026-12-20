import ContactForm from "@/app/reactedge/widgets/ContactForm";
import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import ContentCard from "@/app/directory/components/ContentCard";

export default function Contact() {
  return (
    <>
      <div className="tc-copy tc-contact-copy">
        <p className="tc-location"><MapPin size={18} /> Poole, Dorset</p>
        <h1>Contact us<span>.</span></h1>
        <p>
          To list your business, send us your name, postcode and the services
          you offer. We welcome local tradespeople, professional service
          providers and educators.
        </p>
        <p>
          You can also report an outdated listing here. For quotes or bookings,
          contact the provider directly.
        </p>
        <Link href="/#trades">Browse services <ArrowRight size={18} /></Link>
      </div>
      <ContentCard>
        <ContactForm />
        <p className="tc-note">
          Read our <Link href="/privacy">privacy policy</Link> to see how we
          handle your message.
        </p>
      </ContentCard>
    </>
  );
}
