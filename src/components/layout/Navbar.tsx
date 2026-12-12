"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Products", href: "/products" },
  { name: "Projects", href: "/projects" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#071426]/95 text-white backdrop-blur-lg">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:px-12"
      >
        <Link
          href="/"
          aria-label="Kaotheem Energy Services homepage"
          className="shrink-0"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/images/kaotheem-logo2.png"
            alt="Kaotheem Energy Services Ltd"
            width={150}
            height={100}
            priority
            className="h-16 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`text-sm font-medium transition ${
                isActive(item.href)
                  ? "text-blue-400"
                  : "text-slate-300 hover:text-blue-400"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="mailto:info@kaotheem.com?subject=Request%20for%20Quotation"
          className="hidden bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500 lg:block"
        >
          Request a Quote
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="flex h-11 w-11 items-center justify-center border border-white/20 text-2xl transition hover:border-blue-400 lg:hidden"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#071426] px-6 py-6 lg:hidden"
        >
          <div className="flex flex-col gap-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`px-4 py-3 text-sm font-medium transition ${
                  isActive(item.href)
                    ? "border-l-2 border-blue-400 bg-blue-500/10 text-blue-400"
                    : "text-slate-300 hover:bg-white/5 hover:text-blue-400"
                }`}
              >
                {item.name}
              </Link>
            ))}

            <a
              href="mailto:info@kaotheem.com?subject=Request%20for%20Quotation"
              onClick={() => setMenuOpen(false)}
              className="mt-4 bg-blue-600 px-5 py-4 text-center text-sm font-semibold transition hover:bg-blue-500"
            >
              Request a Quote
            </a>

            <div className="mt-2 space-y-2">
              <a
                href="tel:+2348160029024"
                className="block border border-white/20 px-5 py-4 text-center text-sm font-medium text-slate-300 transition hover:border-blue-400 hover:text-blue-400"
              >
                Call +234 816 002 9024
              </a>

              <a
                href="tel:+2348084158103"
                className="block border border-white/20 px-5 py-4 text-center text-sm font-medium text-slate-300 transition hover:border-blue-400 hover:text-blue-400"
              >
                Call +234 808 415 8103
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
