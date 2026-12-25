import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { categories, products } from "@/data/products";

export function ProductCategories() {
  return (
    <section className="wrap py-16 md:py-24">
      <h2>What we make</h2>
      <ul className="mt-8 border-t border-primary/25">
        {categories.map(({ slug, name }) => (
          <li key={slug} className="border-b border-primary/25">
            <Link href={`/products#${slug}`} className="group grid gap-1 py-5 md:grid-cols-[1fr_1.2fr_auto] md:items-center md:gap-8">
              <h3 className="text-primary decoration-2 underline-offset-4 group-hover:underline md:text-2xl">{name}</h3>
              <p className="text-base">{products.filter((p) => p.category === slug).map((p) => p.name).join(", ")}</p>
              <ArrowRight aria-hidden="true" className="hidden text-primary transition-transform group-hover:translate-x-1 md:block" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
