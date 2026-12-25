"use client";

import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/config/site";
import { categories } from "@/data/products";

const field = "mt-1 block w-full rounded-sm border border-foreground/50 bg-white px-4 py-3 text-base";

// Writes the enquiry into WhatsApp, so the site neither stores personal data nor needs a form service.
function sendToWhatsApp(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const lines = [...new FormData(event.currentTarget)].filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`);
  window.location.href = whatsappLink(["Hello NOOLARA,", "", ...lines].join("\n"));
}

export function ContactForm() {
  return (
    <form onSubmit={sendToWhatsApp} className="grid gap-5 sm:grid-cols-2">
      <label>Your name<input name="Name" required maxLength={80} autoComplete="name" className={field} /></label>
      <label>Organisation (optional)<input name="Organisation" maxLength={120} autoComplete="organization" className={field} /></label>
      <label>
        What do you need?
        <select name="Requirement" className={field}>
          {categories.map((c) => <option key={c.slug}>{c.name}</option>)}
          <option>Something else</option>
        </select>
      </label>
      <label>Quantity (approximate)<input name="Quantity" type="number" min="1" inputMode="numeric" className={field} /></label>
      <label className="sm:col-span-2">Details<textarea name="Details" required maxLength={1000} rows={5} className={field} /></label>
      <div className="sm:col-span-2">
        <Button type="submit">Continue in WhatsApp</Button>
        <p className="mt-3 text-base">This opens WhatsApp with your message ready. Nothing is sent until you press send there.</p>
      </div>
    </form>
  );
}
