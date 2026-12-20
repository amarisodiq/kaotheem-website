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

const services = [
  { name: "Conventional NDT", href: "/services/conventional-ndt" },
  { name: "Advanced NDT", href: "/services/advanced-ndt" },
  { name: "Asset Integrity", href: "/services/asset-integrity" },
  { name: "Rope Access", href: "/services/rope-access" },
  {
    name: "Engineering & Procurement",
    href: "/services/engineering-procurement",
  },
  { name: "Training & Consultancy", href: "/services/training-consultancy" },
  { name: "Civil & Construction", href: "/services/civil-construction" },
  { name: "Helideck Inspection", href: "/services/helideck-inspection" },
  { name: "Tank Inspection", href: "/services/tank-inspection" },
  {
    name: "Tank Cleaning & Desludging",
    href: "/services/tank-cleaning-desludging",
  },
  {
    name: "Hull & Structural Inspection",
    href: "/services/hull-structural-inspection",
  },
  { name: "Hull Cleaning", href: "/services/hull-cleaning" },
  { name: "NDT Consumables", href: "/services/ndt-consumables" },
  {
    name: "Engineering & Software Solutions",
    href: "/services/engineering-software-solutions",
  },
  { name: "Crewing Services", href: "/services/crewing-services" },
  { name: "Ship Chartering", href: "/services/ship-chartering" },
  { name: "Ship Management", href: "/services/ship-management" },
  { name: "Manpower Supply", href: "/services/manpower-supply" },
  {
    name: "Fabrication / Maintenance & Repair",
    href: "/services/fabrication-maintenance-repair",
  },
  { name: "Electrical Services", href: "/services/electrical" },
  { name: "Instrumentation", href: "/services/instrumentation" },
  { name: "Fabric Maintenance", href: "/services/fabric-maintenance" },
  { name: "Mechanical Services", href: "/services/mechanical" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const closeMenus = () => {
    setMenuOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#071426]/95 text-white backdrop-blur-lg">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:px-12"
      >
        {/* Logo */}
        <Link
          href="/"
          aria-label="Kaotheem Energy Services homepage"
          className="shrink-0"
          onClick={closeMenus}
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
          {navigation.map((item) =>
            item.name === "Services" ? (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                {/* Services Main Link */}
                <Link
                  href="/services"
                  aria-current={isActive("/services") ? "page" : undefined}
                  aria-haspopup="true"
                  aria-expanded={servicesOpen}
                  className={`flex items-center gap-2 text-sm font-medium transition ${
                    isActive("/services")
                      ? "text-blue-400"
                      : "text-slate-300 hover:text-blue-400"
                  }`}
                >
                  Services
                  <svg
                    className={`h-3 w-3 transition-transform duration-200 ${
                      servicesOpen ? "rotate-180" : ""
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      d="m6 9 6 6 6-6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>

                {/* Desktop Services Dropdown */}
                {servicesOpen && (
                  <div
                    id="desktop-services-menu"
                    className="absolute left-1/2 top-full z-50 mt-0 w-[760px] -translate-x-1/2 border border-white/10 bg-[#0b1d33] p-6 shadow-2xl"
                  >
                    <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
                          What We Do
                        </p>
                        <h3 className="mt-1 text-lg font-semibold text-white">
                          Our Services
                        </h3>
                      </div>

                      <Link
                        href="/services"
                        onClick={closeMenus}
                        className="text-sm font-medium text-blue-400 transition hover:text-blue-300"
                      >
                        View All Services →
                      </Link>
                    </div>

                    <div className="grid grid-cols-3 gap-x-6 gap-y-1">
                      {services.map((service) => (
                        <Link
                          key={service.href}
                          href={service.href}
                          onClick={closeMenus}
                          aria-current={
                            pathname === service.href ? "page" : undefined
                          }
                          className={`border-l-2 px-3 py-2.5 text-sm transition ${
                            pathname === service.href
                              ? "border-blue-400 bg-blue-500/10 text-blue-400"
                              : "border-transparent text-slate-300 hover:border-blue-400 hover:bg-white/5 hover:text-blue-400"
                          }`}
                        >
                          {service.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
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
            ),
          )}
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
          onClick={() => {
            setMenuOpen(!menuOpen);
            setMobileServicesOpen(false);
          }}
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
          className="max-h-[85vh] overflow-y-auto border-t border-white/10 bg-[#071426] px-6 py-6 lg:hidden"
        >
          <div className="flex flex-col gap-2">
            {navigation.map((item) =>
              item.name === "Services" ? (
                <div key={item.name}>
                  <div className="flex items-center gap-2">
                    {/* Main Services Link */}
                    <Link
                      href="/services"
                      onClick={closeMenus}
                      aria-current={isActive("/services") ? "page" : undefined}
                      className={`flex-1 px-4 py-3 text-sm font-medium transition ${
                        isActive("/services")
                          ? "border-l-2 border-blue-400 bg-blue-500/10 text-blue-400"
                          : "text-slate-300 hover:bg-white/5 hover:text-blue-400"
                      }`}
                    >
                      Services
                    </Link>

                    {/* Mobile Expand Button */}
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                      aria-label="Expand services"
                      aria-expanded={mobileServicesOpen}
                      aria-controls="mobile-services-menu"
                      className="flex h-11 w-12 items-center justify-center border border-white/10 text-slate-300 transition hover:border-blue-400 hover:text-blue-400"
                    >
                      <svg
                        className={`h-4 w-4 transition-transform duration-200 ${
                          mobileServicesOpen ? "rotate-180" : ""
                        }`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          d="m6 9 6 6 6-6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>

                  {/* Mobile Services List */}
                  {mobileServicesOpen && (
                    <div
                      id="mobile-services-menu"
                      className="mt-2 ml-4 border-l border-blue-500/40 pl-3"
                    >
                      <Link
                        href="/services"
                        onClick={closeMenus}
                        className="mb-2 block px-3 py-3 text-sm font-semibold text-blue-400 hover:bg-white/5"
                      >
                        View All Services →
                      </Link>

                      <div className="flex flex-col gap-1">
                        {services.map((service) => (
                          <Link
                            key={service.href}
                            href={service.href}
                            onClick={closeMenus}
                            aria-current={
                              pathname === service.href ? "page" : undefined
                            }
                            className={`px-3 py-3 text-sm transition ${
                              pathname === service.href
                                ? "bg-blue-500/10 text-blue-400"
                                : "text-slate-300 hover:bg-white/5 hover:text-blue-400"
                            }`}
                          >
                            {service.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={closeMenus}
                  className={`px-4 py-3 text-sm font-medium transition ${
                    isActive(item.href)
                      ? "border-l-2 border-blue-400 bg-blue-500/10 text-blue-400"
                      : "text-slate-300 hover:bg-white/5 hover:text-blue-400"
                  }`}
                >
                  {item.name}
                </Link>
              ),
            )}

            {/* Mobile CTA */}
            <a
              href="mailto:info@kaotheem.com?subject=Request%20for%20Quotation"
              onClick={closeMenus}
              className="mt-4 bg-blue-600 px-5 py-4 text-center text-sm font-semibold transition hover:bg-blue-500"
            >
              Request a Quote
            </a>

            {/* Mobile Contact Numbers */}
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
