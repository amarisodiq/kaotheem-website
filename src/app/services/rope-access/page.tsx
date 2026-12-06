
import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Rope Access Services in Nigeria | Kaotheem",
  description:
    "Industrial rope access services in Nigeria, delivered by IRATA-certified technicians for inspection, maintenance and structural work in difficult-to-access areas.",
  alternates: {
    canonical: "/services/rope-access",
  },
  openGraph: {
    title: "Industrial Rope Access Services | Kaotheem",
    description:
      "IRATA-certified rope access technicians supporting industrial inspection, maintenance and structural work in Nigeria.",
    url: "/services/rope-access",
    type: "website",
  },
};

const faqs = [
  {
    question: "What are industrial rope access services?",
    answer:
      "Industrial rope access uses specialist rope-based techniques to reach elevated and difficult-to-access work areas for inspection, maintenance and other suitable industrial activities.",
  },
  {
    question: "Does Kaotheem provide IRATA-certified rope access technicians?",
    answer:
      "Yes. Kaotheem provides rope access services supported by IRATA-certified technicians.",
  },
  {
    question: "What activities can Kaotheem support through rope access?",
    answer:
      "Our rope access services include inspection access, industrial maintenance, structural repairs, offshore support, plant and facility maintenance, and access planning for difficult-to-reach areas.",
  },
  {
    question: "Which industries can benefit from rope access?",
    answer:
      "Rope access can support suitable work scopes across oil and gas facilities, offshore platforms, marine structures, industrial plants, storage tanks and elevated infrastructure.",
  },
  {
    question: "How can I request rope access services?",
    answer:
      "Contact Kaotheem Energy Services with your project location, work scope and access requirements so our team can discuss the appropriate support.",
  },
];

export default function RopeAccessPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Industrial Access Solutions"
      title="Industrial Rope Access"
      highlightedTitle="Services."
      description="Professional industrial rope access services delivered by IRATA-certified technicians for inspection, maintenance and structural work in elevated and difficult-to-access environments."
      heroImage="/images/services/rope-access-tank-inspection.webp"
      heroImageAlt="Industrial rope access inspection of a storage tank"
      introEyebrow="IRATA-Certified Rope Access"
      introTitle="Specialist Access for Challenging Work Environments."
      introParagraphs={[
        "Kaotheem Energy Services provides industrial rope access services supported by IRATA-certified technicians for suitable inspection, maintenance and structural work.",
        "Our services help provide access to elevated and difficult-to-reach locations where conventional access arrangements, such as scaffolding or elevated work platforms, may be impractical.",
        "Each work scope is evaluated based on site conditions, task requirements, personnel qualifications and appropriate safety controls.",
      ]}
      introImage="/images/services/industrial-rope-access-services.webp"
      introImageAlt="Industrial rope access services for inspection and maintenance work"
      capabilitiesEyebrow="Our Rope Access Capabilities"
      capabilitiesTitle="Specialist Industrial Access Services."
      capabilitiesDescription="Our rope access team supports inspection, maintenance and structural work across challenging industrial environments."
      capabilities={[
        {
          number: "01",
          title: "Rope Access Inspection",
          description:
            "Access support for inspection activities on elevated structures, equipment and difficult-to-reach areas.",
        },
        {
          number: "02",
          title: "Industrial Maintenance",
          description:
            "Maintenance support for industrial equipment, structures and facilities in elevated work locations.",
        },
        {
          number: "03",
          title: "Structural Repairs",
          description:
            "Access support for suitable repair and maintenance work on elevated industrial structures and infrastructure.",
        },
        {
          number: "04",
          title: "Offshore Rope Access",
          description:
            "Rope access support for suitable inspection and maintenance activities on offshore and marine facilities.",
        },
        {
          number: "05",
          title: "Plant & Facility Maintenance",
          description:
            "Access support for maintenance activities across industrial plants and operating facilities.",
        },
        {
          number: "06",
          title: "Difficult-to-Reach Access",
          description:
            "Assessment and planning of access arrangements for work locations where conventional access methods may be challenging.",
        },
      ]}
      applicationsEyebrow="Work Environments"
      applicationsTitle="Supporting Work Across Industrial Facilities."
      applicationsDescription="Our rope access services support suitable work scopes across a range of industrial and infrastructure environments."
      applications={[
        "Offshore Platforms",
        "Oil & Gas Facilities",
        "Industrial Plants",
        "Storage Tanks",
        "Marine Structures",
        "Elevated Infrastructure",
      ]}
      faqs={faqs}
      relatedTitle="Explore Our Related Services."
      relatedDescription="Explore other inspection and engineering capabilities that may support your industrial project."
      relatedLinks={[
        {
          title: "Asset Integrity & Inspection",
          description:
            "Inspection and condition assessment solutions for industrial assets and critical equipment.",
          href: "/services/asset-integrity",
        },
        {
          title: "Advanced NDT",
          description:
            "Specialised non-destructive testing methods for industrial components and structures.",
          href: "/services/advanced-ndt",
        },
      ]}
      finalTitle="Need Rope Access Support for Your Project?"
      finalDescription="Contact Kaotheem Energy Services to discuss your site conditions and rope access requirements."
    />
  );
}
