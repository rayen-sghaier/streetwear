"use client";

import { Menu, Shield, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import clsx from "clsx";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/new-drops", label: "New Drops" }
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-bone/10 bg-ink/88 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center border border-acid bg-acid text-ink shadow-hard">
            <ShoppingBag size={22} strokeWidth={2.5} />
          </span>
          <span className="font-display text-2xl uppercase tracking-normal text-bone">
            DROPZONE
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "text-sm font-black uppercase text-bone/70 transition hover:text-acid",
                pathname === item.href && "text-acid"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/admin/login"
            className="inline-flex h-11 items-center gap-2 border border-bone/15 px-4 text-sm font-black uppercase text-bone/80 transition hover:border-ember hover:text-ember"
          >
            <Shield size={16} />
            Admin
          </Link>
          <Link
            href="/shop"
            className="inline-flex h-11 items-center gap-2 bg-bone px-4 text-sm font-black uppercase text-ink transition hover:bg-acid"
          >
            <ShoppingBag size={16} />
            Shop
          </Link>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center border border-bone/15 text-bone md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-bone/10 bg-ink px-4 py-5 md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border border-bone/10 px-4 py-3 text-sm font-black uppercase text-bone/80"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/admin/login"
              onClick={() => setOpen(false)}
              className="border border-ember/60 px-4 py-3 text-sm font-black uppercase text-ember"
            >
              Admin
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
