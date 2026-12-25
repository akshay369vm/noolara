import Link from "next/link";
import { nav, site } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="stitch text-secondary" />
      <div className="wrap grid gap-10 py-14 text-base md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="text-3xl font-bold tracking-[0.14em] [font-stretch:120%]">{site.name}</p>
          <p className="mt-2 text-lg">{site.tagline}</p>
          <p className="mt-6">Pattambi, Palakkad, Kerala, India</p>
        </div>
        <ul>
          {[...nav, { href: "/privacy", label: "Privacy policy" }].map(({ href, label }) => (
            <li key={href}><Link href={href} className="inline-block py-1.5 underline-offset-4 hover:underline">{label}</Link></li>
          ))}
        </ul>
        <ContactLinks />
      </div>
    </footer>
  );
}

export function ContactLinks() {
  const links = [
    site.phone && { href: `tel:${site.phone.replace(/[^\d+]/g, "")}`, label: site.phone },
    site.email && { href: `mailto:${site.email}`, label: site.email },
    site.instagram && { href: site.instagram, label: "Instagram" },
  ].filter((link) => !!link);
  return (
    <ul>
      {links.map(({ href, label }) => (
        <li key={href}><a href={href} className="inline-block py-1.5 underline-offset-4 hover:underline">{label}</a></li>
      ))}
    </ul>
  );
}
