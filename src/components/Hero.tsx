import Link from "next/link";
import { Garment } from "@/components/Garment";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { buttonVariants } from "@/components/ui/button";
import { categories } from "@/data/products";

export function Hero() {
  return (
    <section className="overflow-hidden bg-primary text-primary-foreground">
      <div className="wrap grid gap-8 pt-10 pb-12 md:pt-16 lg:grid-cols-[1.7fr_1fr] lg:items-end lg:gap-16">
        <h1>Uniforms and group clothing, made to order in Pattambi.</h1>
        <div>
          <p className="max-w-md">We buy the fabric, cut it and stitch it for colleges, temples, caterers, hospitals, hotels and schools.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppButton variant="secondary">Get a quote</WhatsAppButton>
            <Link href="/products" className={buttonVariants({ variant: "outline" })}>See products</Link>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto pt-2 pb-10 md:pb-14">
        <div className="relative w-max min-w-full">
          <div className="absolute inset-x-0 top-1.5 h-[3px] bg-secondary" />
          <ul className="relative mx-auto flex max-w-[90rem] px-5 sm:px-8">
            {categories.map(({ slug, short, garment }, i) => (
              <li key={slug} className="w-40 shrink-0 sm:w-48 lg:w-auto lg:flex-1">
                <Link href={`/products#${slug}`} className="block text-center">
                  <Garment kind={garment} className={`hang mx-auto w-full px-1 ${i % 2 ? "text-background" : "text-secondary"}`} />
                  <span className="mt-2 block font-medium">{short}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
