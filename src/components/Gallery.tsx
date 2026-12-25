import Image from "next/image";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { basePath } from "@/config/site";
import { gallery } from "@/data/gallery";

export function Gallery({ limit }: { limit?: number }) {
  if (!gallery.length) {
    return (
      <div className="mt-6 max-w-xl">
        <p className="mb-6">Photographs of our finished orders are on the way. Until then, message us and we will show you work close to what you need.</p>
        <WhatsAppButton subject="recent work and would like to see photographs of completed orders">Ask for photos</WhatsAppButton>
      </div>
    );
  }
  return (
    <ul className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
      {gallery.slice(0, limit).map(({ caption, ...photo }) => (
        <li key={photo.src} className="mb-5 break-inside-avoid">
          <figure>
            <Image {...photo} src={basePath + photo.src} alt={photo.alt} className="w-full" />
            <figcaption className="mt-2 text-base">{caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
