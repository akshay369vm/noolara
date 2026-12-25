import type { Metadata } from "next";
import { Process } from "@/components/Process";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Custom orders",
  description: "How a custom or bulk clothing order works at NOOLARA, from fabric and design to stitching and delivery.",
  alternates: { canonical: "/custom-orders" },
};

const checklist = ["The garment and who will wear it", "Roughly how many, with sizes if you have them", "The date you need them", "Where they should be delivered", "Reference photos or your current uniform"];

export default function CustomOrders() {
  return (
    <>
      <div className="wrap py-14 md:py-20">
        <h1 className="text-primary">How a custom order works</h1>
        <p className="mt-4 max-w-2xl">Bulk and individual orders follow the same steps. We give you a quotation once the fabric, design and quantity are clear.</p>
        <div className="mt-12 text-primary [&_p]:text-foreground">
          <h2>Step by step</h2>
          <Process />
        </div>
      </div>
      <section className="bg-secondary">
        <div className="wrap grid gap-8 py-16 md:grid-cols-2 md:gap-16 md:py-20">
          <div>
            <h2 className="text-primary">What to send us first</h2>
            <p className="mt-4 mb-6 max-w-md">You don&apos;t need all of this to start. It just helps us quote sooner.</p>
            <WhatsAppButton subject="custom orders" />
          </div>
          <ul>
            {checklist.map((item) => <li key={item} className="border-b border-primary/25 py-3">{item}</li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
