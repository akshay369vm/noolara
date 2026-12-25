import Link from "next/link";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { buttonVariants } from "@/components/ui/button";

export function ContactCta() {
  return (
    <section className="bg-secondary text-primary">
      <div className="wrap grid gap-6 py-16 md:grid-cols-[1.5fr_1fr] md:items-end md:py-20">
        <div>
          <h2>Planning an order for a group?</h2>
          <p className="mt-4 max-w-xl text-foreground">Tell us the garment, how many you need and when. Smaller and individual orders are welcome too.</p>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <WhatsAppButton subject="bulk orders" />
          <Link href="/custom-orders" className={buttonVariants({ variant: "outline" })}>How it works</Link>
        </div>
      </div>
    </section>
  );
}
