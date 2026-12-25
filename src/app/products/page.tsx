import type { Metadata } from "next";
import { ContactCta } from "@/components/ContactCta";
import { ProductCard } from "@/components/ProductCard";
import { categories, products } from "@/data/products";

export const metadata: Metadata = {
  title: "Products",
  description: "Custom college, temple festival, catering, medical, corporate and school clothing, made to order in Pattambi, Kerala.",
  alternates: { canonical: "/products" },
};

export default function Products() {
  return (
    <>
      <div className="wrap py-14 md:py-20">
        <h1 className="text-primary">Products</h1>
        <p className="mt-4 max-w-2xl">Everything here is made to order. The sketches show the type of garment; the design, colour and fabric are yours to choose.</p>
        <nav aria-label="Product categories" className="mt-8">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {categories.map(({ slug, name }) => (
              <li key={slug}><a href={`#${slug}`} className="inline-block py-2 text-base font-medium text-primary underline underline-offset-4 hover:decoration-2">{name}</a></li>
            ))}
          </ul>
        </nav>
        {categories.map(({ slug, name, description }) => (
          <section key={slug} id={slug} className="mt-16">
            <div className="stitch text-primary" />
            <h2 className="mt-6 text-primary">{name}</h2>
            <p className="mt-2 max-w-2xl">{description}</p>
            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
              {products.filter((p) => p.category === slug).map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}
            </ul>
          </section>
        ))}
      </div>
      <ContactCta />
    </>
  );
}
