import { testimonials } from "@/data/gallery";

export function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section className="wrap py-16 md:py-24">
      <h2>What customers say</h2>
      <ul className="mt-8 grid gap-10 md:grid-cols-2">
        {testimonials.map(({ quote, name, organisation }) => (
          <li key={name + organisation}>
            <blockquote className="text-xl">{quote}</blockquote>
            <p className="mt-3 text-base font-semibold">{name}, {organisation}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
