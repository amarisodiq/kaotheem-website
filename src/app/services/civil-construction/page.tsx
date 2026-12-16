import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Civil & Construction Services in Nigeria",
  description:
    "Kaotheem Energy Services provides civil construction, building construction, road works, drainage systems, concrete works and industrial infrastructure support in Nigeria.",
  alternates: {
    canonical: "/services/civil-construction",
  },
  openGraph: {
    title: "Civil & Construction Services | Kaotheem",
    description:
      "Civil engineering and construction support for buildings, roads, drainage systems and industrial infrastructure in Nigeria.",
    url: "/services/civil-construction",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What civil and construction services does Kaotheem provide?",
    answer:
      "Kaotheem Energy Services provides civil and construction services including building construction, road works, drainage systems, concrete works, structural works, site preparation and industrial facility improvements.",
  },
  {
    question: "Does Kaotheem handle industrial building construction?",
    answer:
      "Yes. We undertake building construction activities for industrial and commercial projects, based on approved project specifications and client requirements.",
  },
  {
    question: "Does Kaotheem provide road and drainage construction?",
    answer:
      "Yes. Our civil construction activities include road construction, access road improvements and drainage works for industrial and infrastructure projects.",
  },
  {
    question: "Does Kaotheem undertake concrete and structural works?",
    answer:
      "Yes. Our construction scope includes concrete-related activities and structural works for industrial facilities and infrastructure projects.",
  },
  {
    question: "Which industries does Kaotheem support?",
    answer:
      "Our civil and construction services support oil and gas facilities, industrial plants, commercial developments and infrastructure projects.",
  },
  {
    question: "How can I request a construction quotation?",
    answer:
      "Send your project details, location and scope of work to info@kaotheem.com. Our team can review your enquiry and discuss the requirements.",
  },
];


export default function CivilConstructionPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Infrastructure & Construction"
      title="Civil &"
      highlightedTitle="Construction"
      description="Civil engineering and construction services covering building construction, road works, drainage systems, concrete works and industrial infrastructure projects across Nigeria."
      heroImage="/images/services/reinforcement-steel-inspection.webp"
      heroImageAlt="Inspection of reinforcement steel and concrete works at an industrial construction site"

      introEyebrow="Civil & Construction"
      introTitle="Supporting Industrial Infrastructure"
      introParagraphs={[
        "Civil and construction works are essential to the development, operation and maintenance of industrial facilities and infrastructure. From building construction and concrete works to roads, drainage systems and structural improvements, these activities help create and maintain functional project environments.",
        "Kaotheem Energy Services undertakes civil and construction activities for industrial, commercial and infrastructure projects. Our work is guided by project specifications, site conditions, approved designs and applicable safety requirements.",
        "We support construction and infrastructure requirements through general civil works, structural activities, site preparation, facility improvements and construction maintenance, with the scope of each project determined by client requirements.",
      ]}
      introImage="/images/services/civil-construction-site-inspection.webp"
      introImageAlt="Civil construction and infrastructure activities at an industrial site"

      capabilitiesEyebrow="Our Capabilities"
      capabilitiesTitle="Civil Engineering & Construction Services"
      capabilitiesDescription="We undertake civil construction and infrastructure activities tailored to the technical specifications and requirements of individual projects."
      capabilities={[
        {
          number: "01",
          title: "General Civil Works",
          description:
            "Civil construction activities involving site infrastructure, building works, concrete structures and other project-related civil requirements.",
        },
        {
          number: "02",
          title: "Concrete Works",
          description:
            "Concrete construction activities involving foundations, slabs, beams, columns, reinforced concrete elements and related structural components.",
        },
        {
          number: "03",
          title: "Structural Works",
          description:
            "Construction and modification of structural components for industrial buildings, facilities and infrastructure projects.",
        },
        {
          number: "04",
          title: "Facility Improvements",
          description:
            "Improvement, modification and rehabilitation works to support the functionality and continued use of existing industrial facilities.",
        },
        {
          number: "05",
          title: "Site Preparation",
          description:
            "Preparation of construction areas, including site clearance, ground preparation and related preliminary civil activities.",
        },
        {
          number: "06",
          title: "Construction Maintenance",
          description:
            "Maintenance and repair activities involving civil structures, building components and infrastructure within industrial environments.",
        },
        {
          number: "07",
          title: "Building Construction",
          description:
            "Construction of commercial and industrial buildings based on project requirements, approved drawings and applicable specifications.",
        },
        {
          number: "08",
          title: "Road Construction",
          description:
            "Construction and improvement of access roads, internal facility roads and associated road infrastructure.",
        },
        {
          number: "09",
          title: "Drainage Works",
          description:
            "Construction and improvement of drainage channels and systems for effective surface water management across project sites.",
        },
      ]}

      applicationsEyebrow="Where We Work"
      applicationsTitle="Civil Construction Across Industrial Environments"
      applicationsDescription="Our civil and construction activities support infrastructure development, building projects and industrial facility requirements."
      applications={[
        "Commercial Building Projects",
        "Industrial Building Projects",
        "Road Infrastructure",
        "Drainage Infrastructure",
        "Oil and Gas Facilities",
        "Industrial Plants",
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
      finalTitle="Planning a Civil or Construction Project?"
      finalDescription="Contact Kaotheem Energy Services to discuss your building construction, road works, drainage, concrete works and industrial infrastructure requirements."
    />
  );
}
