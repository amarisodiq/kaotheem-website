
import type { MetadataRoute } from "next";
import { productGroups } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://kaotheem.com";

  const routes = [
    "",
    "/about",
    "/services",
    "/products",
    "/projects",
    "/gallery",
    "/contact",
  ];

  const staticPages = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const productPages = productGroups.flatMap((group) =>
    group.products.map((product) => ({
      url: `${baseUrl}/products/${product.code
        .toLowerCase()
        .replace(/\s+/g, "-")}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }))
  );

  return [...staticPages, ...productPages];
}
