import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { ContactLinks } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact NOOLARA in Pattambi, Kerala for custom uniforms and bulk clothing orders.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <div className="wrap py-14 md:py-20">
      <h1 className="text-primary">Tell us what you need</h1>
      <div className="mt-10 grid gap-14 md:grid-cols-[1.6fr_1fr] md:gap-20">
        <ContactForm />
        <div>
          <h2 className="text-2xl text-primary">Prefer to chat?</h2>
          <div className="mt-4 mb-4"><WhatsAppButton>Message us on WhatsApp</WhatsAppButton></div>
          <ContactLinks />
          <h2 className="mt-10 text-2xl text-primary">Find us</h2>
          <p className="mt-2">Pattambi, Palakkad, Kerala, India</p>
          <iframe
            title="Map of Pattambi, Kerala"
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-4 aspect-[4/3] w-full border-0 bg-secondary"
          />
        </div>
      </div>
    </div>
  );
}
