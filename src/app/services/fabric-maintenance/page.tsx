import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Industrial Fabric Maintenance Services in Nigeria | Kaotheem",
  description:
    "Kaotheem Energy Services provides industrial surface preparation, protective coating, corrosion protection, structural maintenance, scaffolding and surface repair services in Nigeria.",
  alternates: {
    canonical: "/services/fabric-maintenance",
  },
  openGraph: {
    title: "Industrial Fabric Maintenance Services in Nigeria | Kaotheem",
    description:
      "Explore Kaotheem's surface preparation, protective coating, corrosion protection, scaffolding and structural maintenance services.",
    url: "/services/fabric-maintenance",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What fabric maintenance services does Kaotheem provide?",
    answer:
      "Kaotheem provides surface preparation, protective coating application, corrosion protection, structural maintenance, scaffolding installation and surface repairs.",
  },
  {
    question: "Does Kaotheem provide industrial protective coating?",
    answer:
      "Yes. We undertake protective coating application for suitable industrial surfaces and structures.",
  },
  {
    question: "Does Kaotheem handle corrosion protection?",
    answer:
      "Yes. Our fabric maintenance services include corrosion protection for industrial structures, equipment and components.",
  },
  {
    question: "Does Kaotheem provide scaffolding services?",
    answer:
      "Yes. We install scaffolding systems to provide access for industrial maintenance activities.",
  },
  {
    question: "How can I request fabric maintenance services?",
    answer:
      "Email info@kaotheem.com with your facility details, project location and maintenance requirements.",
  },
];

export default function FabricMaintenancePage() {
  return (
    <ServiceDetailLayout
      eyebrow="Industrial Maintenance"
      title="Fabric"
      highlightedTitle="Maintenance"
      description="Industrial surface preparation, protective coating, corrosion protection, scaffolding and structural maintenance services for oil and gas and industrial facilities."
      heroImage="/images/services/industrial-pipeline-protective-coating.webp"
      heroImageAlt="Industrial pipeline protective coating application"
      introEyebrow="Fabric Maintenance"
      introTitle="Protecting Industrial Assets"
      introParagraphs={[
        "Industrial structures, equipment and infrastructure are exposed to operating and environmental conditions that can cause surface deterioration and corrosion. Kaotheem Energy Services undertakes fabric maintenance works for industrial and oil and gas facilities in Nigeria.",
        "Our services include surface preparation, protective coating application, corrosion protection, structural maintenance, scaffolding and surface repairs.",
        "We carry out fabric maintenance activities according to project specifications, surface conditions, site requirements and applicable safety procedures.",
      ]}
      introImage="/images/services/industrial-protective-coating-application.webp"
      introImageAlt="Industrial protective coating application"
      capabilitiesEyebrow="Our Capabilities"
      capabilitiesTitle="Our Fabric Maintenance Capabilities"
      capabilitiesDescription="Fabric maintenance services to protect industrial structures, equipment and surfaces against deterioration and corrosion."
      capabilities={[
        {
          number: "01",
          title: "Surface Preparation",
          description:
            "Preparation of industrial surfaces before protective coating and other maintenance activities.",
        },
        {
          number: "02",
          title: "Protective Coating",
          description:
            "Application of protective coating systems to suitable industrial surfaces and structures.",
        },
        {
          number: "03",
          title: "Corrosion Protection",
          description:
            "Corrosion protection works for exposed industrial structures, equipment and components.",
        },
        {
          number: "04",
          title: "Structural Maintenance",
          description:
            "Maintenance of industrial structures and facility components to address deterioration and damage.",
        },
        {
          number: "05",
          title: "Scaffolding Installation",
          description:
            "Installation of scaffolding systems to provide access for industrial maintenance activities.",
        },
        {
          number: "06",
          title: "Surface Repairs",
          description:
            "Repair of damaged or deteriorated industrial surfaces as part of facility maintenance works.",
        },
      ]}
      applicationsEyebrow="Where We Work"
      applicationsTitle="Industrial Applications"
      applicationsDescription="Fabric maintenance support for different industrial operating environments."
      applications={[
        "Offshore Platforms",
        "Oil and Gas Facilities",
        "Storage Tanks",
        "Industrial Plants",
        "Marine Structures",
        "Pipelines and Infrastructure",
      ]}
      relatedTitle="Explore Related Services"
      relatedDescription="Explore other services that support industrial asset performance."
      relatedLinks={[
        {
          title: "Mechanical Services",
          description: "Mechanical equipment and maintenance support.",
          href: "/services/mechanical",
        },
        {
          title: "Rope Access Services",
          description: "Specialized access for elevated work locations.",
          href: "/services/rope-access",
        },
        {
          title: "Asset Integrity & Inspection",
          description: "Inspection and asset integrity services.",
          href: "/services/asset-integrity",
        },
      ]}
      faqs={faqs}
      finalTitle="Planning a Fabric Maintenance Project?"
      finalDescription="Contact our team to discuss your facility maintenance requirements."
    />
  );
}
