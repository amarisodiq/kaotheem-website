import Image from "next/image";
import type { Metadata } from "next";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ProductCatalogue from "@/components/products/ProductCatalogue";
import { productGroups } from "@/data/products";

export const metadata: Metadata = {
  title: "FLUXO NDT Products & Consumables in Nigeria and Sub-Saharan Africa | Kaotheem",
  description:
    "Explore FLUXO magnetic particle inspection, dye penetrant testing, ultrasonic testing consumables, developers, cleaners and inspection products available through Kaotheem Energy Services Ltd in Nigeria and Sub-Saharan Africa.",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "FLUXO NDT Products & Consumables | Kaotheem Nigeria",
    description:
      "Explore FLUXO NDT inspection consumables and request product information or availability from Kaotheem Energy Services Ltd.",
    url: "/products",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#071321] text-white">
      {/* HERO */}
      <section className="relative isolate overflow-hidden border-b border-white/10">
        <Image
          src="/images/fluxo_full.webp"
          alt="Industrial inspection and non-destructive testing"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-[#071321]/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071321] via-[#071321]/80 to-[#071321]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071321] via-transparent to-transparent" />

        <div className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
          <div className="max-w-3xl">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-10 bg-blue-500" />

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                Products & Consumables
              </p>
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              FLUXO NDT Products.
              <span className="mt-2 block text-blue-400">
                Inspection Essentials.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Explore FLUXO consumables for magnetic particle inspection,
              penetrant testing, ultrasonic testing and industrial inspection
              applications through Kaotheem Energy Services.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#catalogue"
                className="bg-blue-600 px-7 py-4 text-sm font-semibold transition hover:bg-blue-500"
              >
                Explore Catalogue →
              </a>

              <a
                href="mailto:info@kaotheem.com?subject=FLUXO%20Product%20Enquiry"
                className="border border-white/30 px-7 py-4 text-sm font-semibold transition hover:border-blue-400 hover:text-blue-400"
              >
                Enquire About Products
              </a>
            </div>

            <div className="mt-16 border-t border-white/20 pt-8">
              <p className="text-sm font-semibold">FLUXO NDT Consumables</p>
              <p className="mt-2 text-xs text-slate-400">
                Magnetic Particle · Penetrant Testing · Ultrasonic Testing
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SREM TECHNOLOGIES INTRODUCTION */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <ScrollReveal>
            <div className="mx-auto max-w-7xl">
              {/* SREM LOGO */}
              <div className="mb-5 flex justify-center">
                <div className="flex h-48 items-center justify-center px-8 py-4">
                  <Image
                    src="/images/brand/srem-logo.webp"
                    alt="SREM Technologies"
                    width={340}
                    height={150}
                    className="h-40 w-auto object-contain"
                  />
                </div>
              </div>

              {/* MANUFACTURER INTRODUCTION */}
              <div className="text-center">
                <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#071321] sm:text-5xl">
                  SREM Technologies
                </h2>

                <p className="mx-auto mt-5 max-w-7xl text-base leading-8 text-slate-600 sm:text-lg">
                  <span className="font-semibold text-[#071321]">
                    SREM Technologies
                  </span>{" "}
                  is a French manufacturer specializing in non-destructive
                  testing (NDT) equipment, consumables, and customized
                  inspection solutions. Its{" "}
                  <span className="font-semibold text-[#071321]">FLUXO®</span>{" "}
                  product range is recognized worldwide for magnetic particle
                  inspection (MPI), liquid penetrant testing (PT), and
                  ultrasonic testing (UT) consumables. Beyond its standard
                  product range, SREM Technologies designs and manufactures
                  specialized inspection systems incorporating ultrasonic and
                  eddy current technologies. The company also provides NDT
                  accessories, maintenance, calibration, and chemical analysis
                  services. As part of the{" "}
                  <span className="font-semibold text-[#071321]">
                    Sofranel Group
                  </span>
                  , a European leader in NDT, SREM Technologies supports
                  customers worldwide through an established network of
                  authorized distributors.
                </p>
              </div>

              {/* KAOTHEEM DISTRIBUTOR INTRODUCTION */}
              <div className="text-center">
                <p className="mx-auto mt-7 max-w-7xl text-base leading-8 text-slate-600 sm:text-lg">
                  <span className="font-semibold text-[#071321]">
                    Kaotheem Energy Services Ltd
                  </span>{" "}
                  provides access to genuine SREM Technologies products,
                  including the trusted{" "}
                  <span className="font-semibold text-[#071321]">FLUXO®</span>{" "}
                  range of magnetic particle inspection and penetrant testing
                  consumables for customers across Nigeria and Sub-Saharan
                  Africa. Through this distributor relationship, we support the
                  supply of quality NDT products for inspection professionals,
                  industrial operators, and oil and gas companies. Product
                  enquiries and supply arrangements are handled by our team.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* COMPLETE PRODUCT CATALOGUE */}
      <ProductCatalogue productGroups={productGroups} />

      {/* PRODUCT ENQUIRY */}
      <section className="bg-[#071321]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-28">
          <ScrollReveal>
            <div className="relative overflow-hidden border border-blue-500/20 bg-[#0d2034] p-8 md:p-14">
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl" />

              <div className="relative flex flex-col justify-between gap-10 md:flex-row md:items-center">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                    Product Enquiries
                  </p>

                  <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
                    Looking for a Specific FLUXO Product?
                    <span className="mt-2 block text-blue-400">
                      Talk to Our Team.
                    </span>
                  </h2>

                  <p className="mt-5 leading-8 text-slate-400">
                    Contact Kaotheem for product information, technical
                    documentation, pricing and availability.
                  </p>
                </div>

                <a
                  href="mailto:info@kaotheem.com?subject=FLUXO%20Product%20Enquiry"
                  className="inline-flex shrink-0 items-center justify-center bg-blue-600 px-8 py-5 text-sm font-semibold transition hover:bg-blue-500"
                >
                  Send Product Enquiry →
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
