import type { MetadataRoute } from "next";
import { productGroups } from "@/data/products";

const BASE_URL = "https://kaotheem.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/services",
    "/products",
    "/projects",
    "/gallery",
    "/contact",

    // NDT and inspection services
    "/services/conventional-ndt",
    "/services/advanced-ndt",
    "/services/asset-integrity",
    "/services/rope-access",
    "/services/tank-inspection",
    "/services/tank-cleaning-desludging",
    "/services/hull-structural-inspection",
    "/services/hull-cleaning",
    "/services/helideck-inspection",

    // Engineering and industrial services
    "/services/engineering-procurement",
    "/services/training-consultancy",
    "/services/civil-construction",
    "/services/engineering-software-solutions",
    "/services/ndt-consumables",

    // Marine and manpower services
    "/services/crewing-services",
    "/services/ship-chartering",
    "/services/ship-management",
    "/services/manpower-supply",

    // Maintenance and technical services
    "/services/fabrication-maintenance-repair",
    "/services/electrical",
    "/services/instrumentation",
    "/services/fabric-maintenance",
    "/services/mechanical",
  ];

  const staticPages: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : route === "/services" ? 0.9 : 0.8,
  }));

  const productPages: MetadataRoute.Sitemap = productGroups.flatMap((group) =>
    group.products.map((product) => ({
      url: `${BASE_URL}/products/${product.code
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-")}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    })),
  );

  // Remove duplicate URLs
  const uniquePages = Array.from(
    new Map(
      [...staticPages, ...productPages].map((page) => [page.url, page]),
    ).values(),
  );

  return uniquePages;
}
