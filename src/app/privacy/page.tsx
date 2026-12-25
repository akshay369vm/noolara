import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How NOOLARA collects and uses the information you share in an enquiry.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  { title: "What the enquiry form does", text: "The form on our contact page writes your name, organisation, requirement, quantity and details into a WhatsApp message on your own device. This website does not store what you type. We receive it only when you press send in WhatsApp." },
  { title: "How we use it", text: "We use the messages, phone number and measurements you send us to reply, prepare a quotation and complete your order. We do not sell them." },
  { title: "Other services", text: "WhatsApp handles messages under its own privacy policy. The map on our contact page is loaded from Google Maps, which may receive your IP address and set cookies. The website is hosted on GitHub Pages, and GitHub logs visitor IP addresses for security." },
  ...(site.umami.websiteId ? [{ title: "Visitor statistics", text: "We use Umami to count page visits. It does not use cookies or identify you personally." }] : []),
  { title: "Your choices", text: "You can ask us what information we hold about you, or ask us to correct or delete it, by messaging us." },
];

export default function Privacy() {
  return (
    <div className="wrap py-14 md:py-20">
      <h1 className="text-primary">Privacy policy</h1>
      {sections.map(({ title, text }) => (
        <section key={title} className="mt-10 max-w-2xl">
          <h2 className="text-2xl text-primary">{title}</h2>
          <p className="mt-2">{text}</p>
        </section>
      ))}
      <Link href="/contact" className="mt-10 inline-block py-2 text-primary underline underline-offset-4">Contact us</Link>
    </div>
  );
}
