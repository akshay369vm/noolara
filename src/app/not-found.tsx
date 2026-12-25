import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="wrap py-24">
      <h1 className="text-primary">This page doesn&apos;t exist.</h1>
      <p className="mt-4 mb-8">The link may be old. Our products are a good place to start again.</p>
      <Link href="/products" className={buttonVariants()}>See products</Link>
    </div>
  );
}
