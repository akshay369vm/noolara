"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/config/site";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 bg-primary text-primary-foreground">
      <nav aria-label="Main" className="wrap flex flex-wrap items-center justify-between" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
        <Link href="/" onClick={() => setOpen(false)} className="py-4 text-2xl font-bold tracking-[0.14em] [font-stretch:120%]">
          {site.name}
        </Link>
        <button type="button" className="-mr-3 p-3 md:hidden" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <ul id="menu" className={`${open ? "block" : "hidden"} w-full pb-4 md:flex md:w-auto md:gap-7 md:pb-0`}>
          {nav.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                aria-current={pathname.replace(/\/$/, "") === href ? "page" : undefined}
                className="block py-3 text-xl decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline md:text-base"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
