import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Civil & Construction Services in Nigeria | Kaotheem",
  description:
    "Kaotheem Energy Services provides civil and construction services in Nigeria, including building construction, road works, drainage, concrete works, structural works and industrial facility improvements.",
  alternates: {
    canonical: "/services/civil-construction",
  },
  openGraph: {
    title: "Civil & Construction Services in Nigeria | Kaotheem",
    description:
      "Kaotheem Energy Services provides building construction, road works, drainage, concrete works, structural works and industrial facility improvements in Nigeria.",
    url: "/services/civil-construction",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What civil and construction services does Kaotheem provide?",
    answer:
      "Kaotheem Energy Services provides building construction, road construction, drainage works, concrete works, structural works, site preparation and industrial facility improvements.",
  },
  {
    question: "Does Kaotheem handle building construction?",
    answer:
      "Yes. Kaotheem undertakes building construction projects for commercial, industrial and other project requirements.",
  },
  {
    question: "Does Kaotheem provide road and drainage construction?",
    answer:
      "Yes. Our civil construction services include road construction and drainage works for infrastructure and development projects.",
  },
  {
    question: "Which sectors does Kaotheem support?",
    answer:
      "Our construction services support oil and gas facilities, industrial plants, commercial infrastructure and other project environments.",
  },
  {
    question: "How can I request a construction quotation?",
    answer:
      "Email info@kaotheem.com with your project location, scope of work and requirements to discuss your construction project.",
  },
];

export default function CivilConstructionPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Infrastructure & Construction"
      title="Civil &"
      highlightedTitle="Construction"
      description="Building construction, road works, drainage, concrete works and industrial civil construction services across Nigeria."
      heroImage="/images/services/reinforcement-steel-inspection.webp"
      heroImageAlt="Inspection of reinforcement steel and concrete works at an industrial construction site"
      introEyebrow="Civil & Construction"
      introTitle="Supporting Industrial Infrastructure"
      introParagraphs={[
        "Kaotheem Energy Services undertakes civil and construction works for industrial facilities and infrastructure projects. Our work supports the development, maintenance and improvement of structures required for industrial operations.",
        "Projects are executed according to approved specifications, site conditions, project requirements and applicable safety procedures.",
        "From general civil works and concrete-related activities to structural works, site preparation and facility improvements, our support is tailored to the scope and requirements of each project.",
      ]}
      introImage="/images/services/civil-construction-site-inspection.webp"
      introImageAlt="Industrial construction site inspection and civil works"
      capabilitiesEyebrow="Our Capabilities"
      capabilitiesTitle="Civil & Construction Support"
      capabilitiesDescription="Our construction support can be tailored to the scope and requirements of individual projects."
      capabilities={[
        {
          number: "01",
          title: "Civil Works",
          description:
            "Support for general civil works within industrial and infrastructure projects.",
        },
        {
          number: "02",
          title: "Concrete Works",
          description:
            "Support for concrete-related construction and maintenance activities.",
        },
        {
          number: "03",
          title: "Structural Works",
          description:
            "Construction support involving industrial structural components.",
        },
        {
          number: "04",
          title: "Facility Improvements",
          description:
            "Support for improvement and modification works within existing facilities.",
        },
        {
          number: "05",
          title: "Site Preparation",
          description:
            "Support for preparing work areas ahead of construction activities.",
        },
        {
          number: "06",
          title: "Construction Maintenance",
          description:
            "Support for maintaining civil structures and infrastructure.",
        },
        {
          number: "07",
          title: "Building Construction",
          description:
            "Construction of buildings for commercial, industrial and other project requirements.",
        },
        {
          number: "08",
          title: "Road Construction",
          description:
            "Road construction works for industrial facilities, commercial developments and infrastructure projects.",
        },
        {
          number: "09",
          title: "Drainage Works",
          description:
            "Construction of drainage systems to support water management across building and infrastructure projects.",
        },
      ]}
      applicationsEyebrow="Where We Work"
      applicationsTitle="Construction Applications"
      applicationsDescription="Civil and construction support for industrial and infrastructure environments."
      applications={[
        "Building Construction",
        "Road Construction",
        "Drainage Works",
        "Oil and Gas Facilities",
        "Industrial Plants",
        "Commercial Infrastructure",
      ]}
      relatedTitle="Explore Related Services"
      relatedDescription="Explore other services that support industrial projects and infrastructure."
      relatedLinks={[
        {
          title: "Engineering & Procurement",
          description: "Engineering and procurement support.",
          href: "/services/engineering-procurement",
        },
        {
          title: "Mechanical Services",
          description: "Mechanical equipment and maintenance support.",
          href: "/services/mechanical",
        },
        {
          title: "Fabric Maintenance",
          description: "Industrial surface and structural maintenance.",
          href: "/services/fabric-maintenance",
        },
      ]}
      faqs={faqs}
      finalTitle="Planning a Construction Project?"
      finalDescription="Contact our team to discuss your civil works and construction requirements."
    />
  );
}
