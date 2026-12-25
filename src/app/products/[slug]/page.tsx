import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Garment } from "@/components/Garment";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { basePath } from "@/config/site";
import { categories, products } from "@/data/products";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

async function getProduct({ params }: Props) {
  const { slug } = await params;
  return products.find((p) => p.slug === slug)!;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { name, description, slug } = await getProduct(props);
  return { title: name, description, alternates: { canonical: `/products/${slug}` } };
}

export default async function ProductPage(props: Props) {
  const product = await getProduct(props);
  const category = categories.find((c) => c.slug === product.category)!;
  const related = products.filter((p) => p.category === product.category && p !== product).slice(0, 4);
  const specs = [["Fabric", product.fabric], ["Sizes", product.sizes], ["Colours", product.colours]].filter(([, value]) => value);

  return (
    <div className="wrap py-10 md:py-16">
      <Link href={`/products#${category.slug}`} className="inline-block py-2 text-base text-primary underline underline-offset-4">{category.name}</Link>
      <div className="mt-4 grid gap-10 md:grid-cols-2 md:gap-16">
        <div className="grid gap-4 self-start">
          {product.photos?.length ? (
            product.photos.map((photo) => (
              <div key={photo.src} className="relative aspect-[4/5]"><Image {...photo} src={basePath + photo.src} alt={photo.alt} fill className="object-cover" /></div>
            ))
          ) : (
            <figure>
              <div className="flex aspect-square items-center justify-center bg-secondary"><Garment kind={product.garment} className="h-[84%] text-background" /></div>
              <figcaption className="mt-2 text-base">Sketch of the garment type. Your design may differ.</figcaption>
            </figure>
          )}
        </div>
        <div>
          <h1 className="text-primary md:text-5xl">{product.name}</h1>
          <p className="mt-5 max-w-xl text-xl">{product.description}</p>
          {specs.length > 0 && (
            <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
              {specs.map(([label, value]) => <div key={label} className="contents"><dt className="font-semibold">{label}</dt><dd>{value}</dd></div>)}
            </dl>
          )}
          <h2 className="mt-10 text-2xl text-primary">What you can choose</h2>
          <ul className="mt-3 mb-10 max-w-xl">
            {category.customise.map((option) => <li key={option} className="border-b border-primary/25 py-2.5">{option}</li>)}
          </ul>
          <WhatsAppButton subject={product.name} />
        </div>
      </div>
      <section className="mt-20">
        <h2 className="text-primary">Related products</h2>
        <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
          {related.map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}
        </ul>
      </section>
    </div>
  );
}
