import type { Metadata } from "next";
import { ContactCta } from "@/components/ContactCta";
import { Gallery } from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Our work",
  description: "Completed uniform and group clothing orders by NOOLARA, Pattambi.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <div className="wrap py-14 md:py-20">
        <h1 className="text-primary">Our work</h1>
        <Gallery />
      </div>
      <ContactCta />
    </>
  );
}
