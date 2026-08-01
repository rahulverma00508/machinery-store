"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

const links = [
  { href: "/catalog", label: "Catalog" },
  { href: "/about", label: "Why IronLine" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-amber-500 font-black text-slate-900">
            IL
          </span>
          <span className="text-lg font-bold tracking-tight">IronLine Machinery</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-slate-900">
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/cart"
          data-testid="cart-link"
          className="relative rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold hover:border-slate-900"
        >
          Cart
          <span
            data-testid="cart-count"
            className="ml-2 rounded-full bg-slate-900 px-2 py-0.5 text-xs font-bold text-white"
          >
            {itemCount}
          </span>
        </Link>
      </div>
    </header>
  );
}
