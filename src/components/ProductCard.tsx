import Image from "next/image";
import Link from "next/link";
import { Garment } from "@/components/Garment";
import { basePath } from "@/config/site";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  const photo = product.photos?.[0];
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        {photo ? (
          <Image src={basePath + photo.src} alt={photo.alt} fill className="object-cover" />
        ) : (
          <Garment kind={product.garment} className="hang absolute inset-0 m-auto h-[82%] text-background" />
        )}
      </div>
      <h3 className="mt-3 decoration-2 underline-offset-4 group-hover:underline">{product.name}</h3>
    </Link>
  );
}
