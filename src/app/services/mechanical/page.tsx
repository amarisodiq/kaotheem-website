import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Mechanical Services in Nigeria | Kaotheem",
  description:
    "Kaotheem Energy Services provides industrial mechanical equipment installation, maintenance, inspection, repairs, component replacement and shutdown services in Nigeria.",
  alternates: {
    canonical: "/services/mechanical",
  },
  openGraph: {
    title: "Mechanical Services in Nigeria | Kaotheem",
    description:
      "Explore Kaotheem's mechanical installation, maintenance, inspection, repair and shutdown services for industrial facilities in Nigeria.",
    url: "/services/mechanical",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What mechanical services does Kaotheem provide?",
    answer:
      "Kaotheem provides mechanical equipment installation, maintenance, inspection, repairs, component replacement and shutdown maintenance services.",
  },
  {
    question: "Does Kaotheem handle industrial equipment installation?",
    answer:
      "Yes. We undertake mechanical equipment and machinery installation for industrial facilities and projects.",
  },
  {
    question: "Does Kaotheem provide mechanical repairs and maintenance?",
    answer:
      "Yes. Our services include mechanical maintenance, equipment repairs and replacement of worn or damaged components.",
  },
  {
    question: "Does Kaotheem provide shutdown maintenance services?",
    answer:
      "Yes. We undertake mechanical maintenance activities during planned industrial shutdowns.",
  },
  {
    question: "How can I request mechanical services?",
    answer:
      "Email info@kaotheem.com with your project details and mechanical service requirements.",
  },
];

export default function MechanicalServicesPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Industrial Engineering"
      title="Mechanical"
      highlightedTitle="Services"
      description="Industrial mechanical equipment installation, maintenance, inspection, repairs and shutdown services for oil and gas facilities and other industrial operations."
      heroImage="/images/industrial-facility.jpeg"
      heroImageAlt="Industrial facility"
      introEyebrow="Mechanical Services"
      introTitle="Supporting Industrial Operations"
      introParagraphs={[
        "Mechanical systems and equipment are essential to the operation of industrial facilities. Kaotheem Energy Services undertakes mechanical works for industrial and oil and gas projects in Nigeria.",
        "Our services include mechanical equipment installation, maintenance, inspection, repairs, component replacement and shutdown maintenance activities.",
        "We execute mechanical works according to project specifications, equipment requirements, site conditions and applicable safety procedures.",
      ]}
      introImage="/images/industrial-maintenance-team.jpeg"
      introImageAlt="Industrial maintenance team"
      capabilitiesEyebrow="Our Capabilities"
      capabilitiesTitle="Our Mechanical Capabilities"
      capabilitiesDescription="Mechanical installation, maintenance and repair services for industrial equipment, machinery and facilities."
      capabilities={[
        {
          number: "01",
          title: "Equipment Installation",
          description:
            "Installation of mechanical equipment, machinery and associated components for industrial facilities.",
        },
        {
          number: "02",
          title: "Mechanical Maintenance",
          description:
            "Maintenance of industrial mechanical systems and equipment to support reliable operation.",
        },
        {
          number: "03",
          title: "Equipment Inspection",
          description:
            "Inspection of mechanical equipment to assess its condition and identify potential issues.",
        },
        {
          number: "04",
          title: "Mechanical Repairs",
          description:
            "Repair of mechanical equipment and systems based on their condition and project requirements.",
        },
        {
          number: "05",
          title: "Component Replacement",
          description:
            "Replacement of worn or damaged mechanical components to support equipment performance.",
        },
        {
          number: "06",
          title: "Shutdown Maintenance",
          description:
            "Mechanical maintenance activities during planned industrial shutdowns and facility maintenance periods.",
        },
      ]}
      applicationsEyebrow="Where We Work"
      applicationsTitle="Industrial Applications"
      applicationsDescription="Mechanical services can support a range of industrial environments."
      applications={[
        "Oil and Gas Facilities",
        "Offshore Installations",
        "Industrial Plants",
        "Processing Facilities",
        "Marine Infrastructure",
        "Manufacturing Facilities",
      ]}
      relatedTitle="Explore Related Services"
      relatedDescription="Discover other inspection and engineering services offered by Kaotheem."
      relatedLinks={[
        {
          title: "Asset Integrity & Inspection",
          description: "Inspection and asset integrity services.",
          href: "/services/asset-integrity",
        },
        {
          title: "Engineering & Procurement",
          description: "Engineering and procurement support.",
          href: "/services/engineering-procurement",
        },
        {
          title: "Maintenance & Repair",
          description: "Industrial maintenance and repair services.",
          href: "/services/maintenance-repair",
        },
      ]}
      faqs={faqs}
      finalTitle="Need Mechanical Service Support?"
      finalDescription="Contact our team to discuss your facility, equipment and project requirements."
    />
  );
}
