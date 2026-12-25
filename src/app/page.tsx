import type { Metadata } from "next";
import { ContactCta } from "@/components/ContactCta";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { ProductCard } from "@/components/ProductCard";
import { ProductCategories } from "@/components/ProductCategories";
import { Testimonials } from "@/components/Testimonials";
import { products } from "@/data/products";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const reasons = [
  { title: "One place, start to finish", text: "Fabric buying, cutting and stitching are handled together, so you deal with one team." },
  { title: "Set up for groups", text: "Our regular work is for colleges, temple committees, caterers and hospitals." },
  { title: "Made to your design", text: "Bring a reference, an existing uniform or only an idea. We work out the details with you." },
  { title: "Small orders too", text: "Bulk orders are our focus, but we also take individual and smaller custom orders." },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className="bg-secondary text-primary">
        <div className="wrap grid items-center gap-6 py-14 md:grid-cols-[auto_1fr] md:gap-16 md:py-20">
          <p lang="ml" className="text-[clamp(7rem,20vw,16rem)] leading-[1.15] font-semibold">നൂൽ</p>
          <div className="max-w-xl">
            <h2>Nool is Malayalam for thread.</h2>
            <p className="mt-4 text-foreground">
              NOOLARA is a family-run garment production unit in Pattambi. We take an order from the first conversation to the finished
              garment, whether it is a festival committee, a hospital ward or a single coat.
            </p>
          </div>
        </div>
      </section>

      <ProductCategories />

      <section className="wrap pb-16 md:pb-24">
        <h2>Featured products</h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
          {products.filter((p) => p.featured).map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}
        </ul>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="wrap py-16 md:py-24">
          <h2>From your message to the finished order</h2>
          <Process />
        </div>
      </section>

      <section className="wrap grid gap-8 py-16 md:grid-cols-[1fr_2fr] md:gap-16 md:py-24">
        <h2>Why order from NOOLARA</h2>
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {reasons.map(({ title, text }) => (
            <div key={title}>
              <dt className="text-xl font-semibold text-primary">{title}</dt>
              <dd className="mt-1">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap pb-16 md:pb-24">
        <h2>Our work</h2>
        <Gallery limit={6} />
      </section>

      <Testimonials />
      <ContactCta />
    </>
  );
}
