export type GarmentKind = "costume" | "kurta" | "chef" | "apron" | "tunic" | "coat" | "shirt" | "polo";

export type Category = {
  slug: string;
  name: string;
  short: string;
  garment: GarmentKind;
  description: string;
  customise: string[];
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  garment: GarmentKind; // sketch shown until there is a photo
  description: string;
  featured?: boolean;
  // Add these only when they are true and confirmed. Empty ones are not shown.
  photos?: { src: string; alt: string }[];
  fabric?: string;
  sizes?: string;
  colours?: string;
};

export const categories: Category[] = [
  {
    slug: "college-festival",
    name: "College and festival clothing",
    short: "College",
    garment: "costume",
    description: "Uniforms and costumes for arts festivals, group performances and cultural events.",
    customise: ["Design worked out from your idea or reference", "Colours for each team or group", "Fabric to suit the performance", "Stitched to individual measurements"],
  },
  {
    slug: "temple-festival",
    name: "Temple festival clothing",
    short: "Temple",
    garment: "kurta",
    description: "Matching traditional clothing for festival committees and groups.",
    customise: ["Traditional design of your choice", "Colour and border", "Fabric", "Stitched to individual measurements"],
  },
  {
    slug: "catering-hospitality",
    name: "Catering and hospitality uniforms",
    short: "Catering",
    garment: "chef",
    description: "Clothing for kitchens, service teams, hotels and restaurants.",
    customise: ["Design for each role", "Colours to match your business", "Fabric to suit the work", "Quantities by size"],
  },
  {
    slug: "medical",
    name: "Medical uniforms",
    short: "Medical",
    garment: "tunic",
    description: "Uniforms and coats for hospitals, clinics and laboratories.",
    customise: ["Design for each department or role", "Colour", "Fabric", "Pockets, sleeves and length"],
  },
  {
    slug: "corporate",
    name: "Corporate uniforms",
    short: "Corporate",
    garment: "polo",
    description: "Staff clothing for offices, shops, workshops and factories.",
    customise: ["Design", "Company colours", "Fabric", "Quantities by size"],
  },
  {
    slug: "institutional",
    name: "Institutional clothing",
    short: "Schools",
    garment: "shirt",
    description: "School uniforms and larger orders for institutions.",
    customise: ["Design matched to your existing uniform", "Colour", "Fabric", "Quantities by size"],
  },
];

export const products: Product[] = [
  { slug: "arts-festival-uniforms", name: "Arts festival uniforms", category: "college-festival", garment: "polo", featured: true, description: "One look for the whole college team, from organisers to volunteers, made in time for the festival dates you give us." },
  { slug: "group-performance-costumes", name: "Group performance costumes", category: "college-festival", garment: "costume", description: "Costumes for dance and stage groups, designed around your performance and stitched for each performer." },
  { slug: "cultural-event-clothing", name: "Cultural event clothing", category: "college-festival", garment: "kurta", description: "Outfits for cultural programmes, whether traditional, contemporary or your own design." },
  { slug: "matching-group-uniforms", name: "Matching group uniforms", category: "college-festival", garment: "shirt", description: "Coordinated clothing for clubs, classes and groups who want to be recognised together." },

  { slug: "temple-festival-uniforms", name: "Temple festival uniforms", category: "temple-festival", garment: "kurta", featured: true, description: "Matching clothing for everyone taking part in the festival, in the colours and style your temple prefers." },
  { slug: "traditional-group-outfits", name: "Traditional group outfits", category: "temple-festival", garment: "costume", description: "Traditional outfits for groups, made to your design and fitted to each person." },
  { slug: "festival-committee-clothing", name: "Festival committee clothing", category: "temple-festival", garment: "shirt", description: "Clothing that makes committee members easy to find in the festival crowd." },

  { slug: "catering-staff-uniforms", name: "Catering staff uniforms", category: "catering-hospitality", garment: "apron", description: "A consistent uniform for your serving team at weddings, functions and events." },
  { slug: "chef-coats", name: "Chef coats", category: "catering-hospitality", garment: "chef", featured: true, description: "Coats for chefs and cooks, made in the cut, colour and fabric you choose." },
  { slug: "hotel-staff-uniforms", name: "Hotel staff uniforms", category: "catering-hospitality", garment: "shirt", description: "Coordinated uniforms for front office, housekeeping and service staff." },
  { slug: "restaurant-uniforms", name: "Restaurant uniforms", category: "catering-hospitality", garment: "polo", description: "Uniforms for the dining floor that match your restaurant's own colours." },
  { slug: "kitchen-staff-clothing", name: "Kitchen staff clothing", category: "catering-hospitality", garment: "apron", description: "Everyday clothing and aprons for kitchen teams." },

  { slug: "nurse-uniforms", name: "Nurse uniforms", category: "medical", garment: "tunic", featured: true, description: "Uniforms for nursing teams, in the design and colour your hospital follows." },
  { slug: "doctor-coats", name: "Doctor coats", category: "medical", garment: "coat", description: "Coats for doctors, with the length, sleeves and pockets you ask for." },
  { slug: "lab-coats", name: "Lab coats", category: "medical", garment: "coat", description: "Coats for laboratories, colleges and clinics, for one person or a full batch." },
  { slug: "hospital-staff-uniforms", name: "Hospital staff uniforms", category: "medical", garment: "tunic", description: "Uniforms that tell departments and support staff apart at a glance." },

  { slug: "corporate-staff-uniforms", name: "Corporate staff uniforms", category: "corporate", garment: "shirt", description: "Shirts and staff clothing for offices, showrooms and customer-facing teams." },
  { slug: "company-branded-clothing", name: "Company-branded clothing", category: "corporate", garment: "polo", description: "Clothing in your company colours. Tell us what branding you need and we will confirm what we can do." },
  { slug: "industrial-uniforms", name: "Industrial uniforms", category: "corporate", garment: "shirt", description: "Workwear for factories and workshops, made to the design you need." },

  { slug: "school-uniforms", name: "School uniforms", category: "institutional", garment: "shirt", description: "Uniforms made to your school's existing design, or a new one we work out with you." },
  { slug: "institutional-bulk-orders", name: "Institutional bulk orders", category: "institutional", garment: "polo", description: "Larger orders for institutions that need one consistent design across many people and sizes." },
];
