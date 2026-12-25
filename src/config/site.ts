export const site = {
  name: "NOOLARA",
  tagline: "Every Thread. A Perfect Creation.",
  url: "https://akshay369vm.github.io/noolara", // change to https://noolara.store once the domain is connected
  description:
    "Custom uniforms and group clothing, cut and stitched to order in Pattambi, Kerala, for colleges, temples, caterers, hospitals, hotels and schools.",

  // Fill these in before launch. Anything left empty is hidden on the site.
  // Search engines are told to stay away until `whatsapp` is set.
  whatsapp: "", // country code + number, digits only, e.g. 91XXXXXXXXXX
  phone: "", // as it should be displayed, e.g. +91 XXXXX XXXXX
  email: "",
  instagram: "", // full profile URL
  umami: { src: "", websiteId: "" }, // analytics; no script loads while empty

  mapQuery: "Pattambi, Palakkad, Kerala", // replace with the exact workshop address
  areas: ["Pattambi", "Palakkad", "Shoranur", "Ottapalam", "Thrithala"],
};

// "/noolara" on github.io, empty on a custom domain. next/image needs it added by hand.
export const basePath = new URL(site.url).pathname.replace(/\/$/, "");

export const nav = [
  { href: "/products", label: "Products" },
  { href: "/gallery", label: "Our work" },
  { href: "/custom-orders", label: "Custom orders" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function enquiryMessage(subject = "custom clothing") {
  return `Hello NOOLARA,

I am interested in your ${subject}.

I would like to know more about available designs, customisation and bulk order pricing.

Please contact me.`;
}
