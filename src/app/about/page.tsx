import type { Metadata } from "next";
import { ContactCta } from "@/components/ContactCta";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: "NOOLARA is a family-run garment production unit in Pattambi, Kerala, making custom uniforms and group clothing.",
  alternates: { canonical: "/about" },
};

const sections = [
  { title: "Our story", text: "The name begins with nool, the Malayalam word for thread. Behind it is a family garment unit that already makes clothing for colleges, temple festivals, caterers and hospitals. NOOLARA is the name we now put on that work." },
  { title: "What we can do", text: "We source fabric, cut it, stitch it and deliver the finished garments. That covers uniforms, coats, costumes and traditional group clothing, in bulk or in smaller numbers." },
  { title: "How we look after quality", text: "Design, fabric and sizes are agreed before anything is cut. Finished pieces are then checked against what was agreed." },
  { title: "Where we work", text: `We are based in Pattambi, in Palakkad district, and mainly serve ${site.areas.slice(1).join(", ")} and nearby towns. If you are elsewhere in Kerala or India, ask us about delivery.` },
];

export default function About() {
  return (
    <>
      <div className="wrap py-14 md:py-20">
        <h1 className="max-w-4xl text-primary">A family garment unit in Pattambi, making clothes for people who work and celebrate together.</h1>
        <div className="mt-14 grid gap-12">
          {sections.map(({ title, text }) => (
            <section key={title} className="grid gap-3 md:grid-cols-[1fr_2fr] md:gap-16">
              <h2 className="text-2xl text-primary">{title}</h2>
              <p className="max-w-2xl">{text}</p>
            </section>
          ))}
        </div>
      </div>
      <ContactCta />
    </>
  );
}
