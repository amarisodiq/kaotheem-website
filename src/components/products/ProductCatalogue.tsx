"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

type Product = {
  code: string;
  name: string;
};

type ProductGroup = {
  title: string;
  abbreviation: string;
  description: string;
  products: Product[];
};

type Props = {
  productGroups: ProductGroup[];
};

const productImages: Record<string, string> = {
  "FLUXO 2": "/images/products/fluxo-2.jpg",
  "FLUXO 3": "/images/products/fluxo-3.jpg",
  "FLUXO 4": "/images/products/fluxo-4.jpg",
  "FLUXO 5": "/images/products/fluxo-5.jpg",
  "FLUXO 6": "/images/products/fluxo-6.jpg",
  "FLUXO 6D": "/images/products/fluxo-6d.jpg",
  "FLUXO 7": "/images/products/fluxo-7.jpg",
  "FLUXO 9": "/images/products/fluxo-9.jpg",
  "FLUXO 11": "/images/products/fluxo-11.jpg",
  "FLUXO 12": "/images/products/fluxo-12.jpg",
  "FLUXO 13": "/images/products/fluxo-13.jpg",
  "FLUXO 15": "/images/products/fluxo-15.jpg",
  "FLUXO 22D": "/images/products/fluxo-22d.jpg",
  "FLUXO P125": "/images/products/fluxo-p125.jpg",
  "FLUXO P139": "/images/products/fluxo-p139.jpg",
  "FLUXO R175": "/images/products/fluxo-r175.jpg",
  "FLUXO P172": "/images/products/fluxo-p172.jpg",
  "FLUXO PHT": "/images/products/fluxo-pht.jpg",
  "FLUXO P500": "/images/products/fluxo-p500.jpg",
  "FLUXO P501": "/images/products/fluxo-p501.jpg",
  "FLUXO P502": "/images/products/fluxo-p502.jpg",
  "FLUXO P502-AF": "/images/products/fluxo-p502-af.jpg",
  "FLUXO R180": "/images/products/fluxo-r180.jpg",
  "FLUXO 8701": "/images/products/fluxo-8701.jpg",
  "FLUXO 8702": "/images/products/fluxo-8702.jpg",
  "FLUXO 8703": "/images/products/fluxo-8703.jpg",
  "FLUXO FS015": "/images/products/fluxo-fs015.jpg",
  "FLUXO FT931": "/images/products/fluxo-ft931.jpg",
  "FLUXO FT959": "/images/products/fluxo-ft959.jpg",
  "FLUXO N150": "/images/products/fluxo-n150.jpg",
  "FLUXO S190": "/images/products/fluxo-s190.jpg",
  "FLUXO N130": "/images/products/fluxo-n130.jpg",
  "FLUXO 215": "/images/products/fluxo-215.jpg",
  "FLUXO 302": "/images/products/fluxo-302.jpg",
  "FLUXO 307": "/images/products/fluxo-307.jpg",
  "FLUXO L": "/images/products/fluxo-l.jpg",
  "FLUXO RD1": "/images/products/fluxo-rd1.jpg",
  "FLUXO RHT": "/images/products/fluxo-rht.jpg",
  "FLUXO NHT": "/images/products/fluxo-nht.jpg",
  "FLUXO US-1": "/images/products/fluxo-us-1.jpg",
  "FLUXO US-3 And FLUXO US-9": "/images/products/fluxo-us3-us9.jpg",
  "FLUXO US-90": "/images/products/fluxo-us-90.jpg",
};

export default function ProductCatalogue({ productGroups }: Props) {
  const [activeFilter, setActiveFilter] = useState("All Products");

  const filters = [
    "All Products",
    ...productGroups.map((group) => group.title),
  ];

  const visibleGroups =
    activeFilter === "All Products"
      ? productGroups
      : productGroups.filter((group) => group.title === activeFilter);

  return (
    <section id="catalogue" className="bg-[#071321]">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <ScrollReveal>
          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
              SREM Technologies · FLUXO Range
            </p>

            <h2 className="mt-5 text-3xl font-bold sm:text-5xl">
              FLUXO Product Catalogue
            </h2>

            <p className="mt-5 leading-8 text-slate-400">
              Explore our range of non-destructive testing products for
              industrial inspection applications.
            </p>
          </div>
        </ScrollReveal>

        {/* FILTERS */}
        <div className="mb-12 flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`border px-5 py-3 text-sm font-semibold transition ${
                activeFilter === filter
                  ? "border-blue-500 bg-blue-600 text-white"
                  : "border-white/10 bg-[#0d2034] text-slate-300 hover:border-blue-500 hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* PRODUCT GRID */}
        <div className="space-y-16">
          {visibleGroups.map((group) => (
            <div key={group.abbreviation}>
              {activeFilter === "All Products" && (
                <div className="mb-7">
                  <h3 className="text-2xl font-bold">{group.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">
                    {group.description}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 lg:grid-cols-5 lg:gap-6">
                {group.products.map((product) => (
                  <ScrollReveal key={product.code}>
                    <Link
                      href={`/products/${product.code.toLowerCase().replace(/\s+/g, "-")}`}
                      className="group block h-full overflow-hidden border border-white/10 bg-[#0d2034] transition duration-300 hover:-translate-y-1 hover:border-blue-500/60"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden bg-white">
                        <Image
                          src={
                            productImages[product.code] ||
                            "/images/fluxo_full.jpg"
                          }
                          alt={`${product.code} ${product.name}`}
                          fill
                          sizes="(max-width: 768px) 50vw, 20vw"
                          className="object-contain p-3 transition duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="p-4 sm:p-5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                          {product.code}
                        </p>

                        <h4 className="mt-3 min-h-14 text-sm font-bold leading-6 text-white sm:text-base">
                          {product.name}
                        </h4>

                        <p className="mt-5 border-t border-white/10 pt-4 text-xs font-semibold text-blue-400 transition group-hover:text-white sm:text-sm">
                          View Product Details →
                        </p>
                      </div>
                    </Link>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
