import { MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { enquiryMessage, whatsappLink } from "@/config/site";

export function WhatsAppButton({ subject, children = "Enquire on WhatsApp", variant }: { subject?: string; children?: React.ReactNode; variant?: "default" | "secondary" | "outline" }) {
  return (
    <a href={whatsappLink(enquiryMessage(subject))} target="_blank" rel="noopener" className={buttonVariants({ variant })}>
      <MessageCircle aria-hidden="true" />
      {children}
    </a>
  );
}
