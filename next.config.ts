import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  async redirects() {
    return [
      // Old homepage URLs
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },

      // Old service pages
      {
        source: "/Asset.html",
        destination: "/services/asset-integrity",
        permanent: true,
      },
      {
        source: "/Advanced NDT.html",
        destination: "/services/advanced-ndt",
        permanent: true,
      },
      {
        source: "/Conventional.html",
        destination: "/services/conventional-ndt",
        permanent: true,
      },
      {
        source: "/Conventional%20NDT.html",
        destination: "/services/conventional-ndt",
        permanent: true,
      },
      {
        source: "/Engineering and software.html",
        destination: "/services/engineering-software-solutions",
        permanent: true,
      },
      {
        source: "/Tank.html",
        destination: "/services/tank-inspection",
        permanent: true,
      },
      {
        source: "/Tank Cleaning.html",
        destination: "/services/tank-cleaning-desludging",
        permanent: true,
      },
      {
        source: "/Hull and structural.html",
        destination: "/services/hull-structural-inspection",
        permanent: true,
      },
      {
        source: "/Rope access.html",
        destination: "/services/rope-access",
        permanent: true,
      },
      {
        source: "/ndt-consumables.html",
        destination: "/services/ndt-consumables",
        permanent: true,
      },

      // Equipment Hiring & Sales
      {
        source: "/Equipment.html",
        destination: "/services/equipment-hiring-sales",
        permanent: true,
      },

      // Old general pages
      {
        source: "/gallery.html",
        destination: "/gallery",
        permanent: true,
      },
      {
        source: "/Contact%20Us.html",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/services.html",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/services/maintenance-repair",
        destination: "/services/fabrication-maintenance-repair",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
