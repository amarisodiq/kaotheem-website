import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Industrial Maintenance & Repair Services in Nigeria",
  description:
    "Kaotheem Energy Services provides industrial maintenance and repair services in Nigeria, including preventive maintenance, corrective maintenance, equipment repairs and shutdown maintenance for oil and gas and industrial facilities.",
  alternates: {
    canonical: "/services/maintenance-repair",
  },
  openGraph: {
    title: "Industrial Maintenance & Repair Services in Nigeria",
    description:
      "Discover industrial maintenance, equipment repair, preventive maintenance and shutdown maintenance services by Kaotheem Energy Services in Nigeria.",
    url: "/services/maintenance-repair",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What industrial maintenance services does Kaotheem provide?",
    answer:
      "Kaotheem Energy Services provides industrial maintenance and repair services, including preventive maintenance, corrective maintenance, equipment repairs, shutdown maintenance, equipment inspection and general facility maintenance.",
  },
  {
    question:
      "What is the difference between preventive and corrective maintenance?",
    answer:
      "Preventive maintenance involves planned activities carried out to reduce the likelihood of equipment failure. Corrective maintenance addresses faults, defects or equipment problems identified during operation or inspection.",
  },
  {
    question: "Does Kaotheem provide equipment repair services?",
    answer:
      "Yes. Kaotheem undertakes industrial equipment and component repair works based on equipment condition, technical requirements and the agreed project scope.",
  },
  {
    question: "Does Kaotheem support shutdown and turnaround maintenance?",
    answer:
      "Kaotheem provides maintenance services for planned industrial shutdowns and turnaround activities, subject to project requirements, personnel availability and agreed scope of work.",
  },
  {
    question:
      "Which industries can benefit from Kaotheem's maintenance services?",
    answer:
      "Our maintenance services are relevant to oil and gas facilities, offshore installations, processing plants, manufacturing facilities and other industrial operating environments.",
  },
  {
    question: "How can I request industrial maintenance services in Nigeria?",
    answer:
      "Contact Kaotheem Energy Services at info@kaotheem.com with details of your facility, equipment, maintenance requirements and project location. Our team can review your enquiry and discuss the next steps.",
  },
];

export default function MaintenanceRepairPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Industrial Maintenance Services"
      title="Maintenance &"
      highlightedTitle="Repair"
      description="Reliable industrial maintenance and repair services for oil and gas facilities, offshore installations and industrial operations in Nigeria. We undertake preventive maintenance, corrective maintenance, equipment repairs and shutdown maintenance to support equipment performance and operational reliability."

      heroImage="/images/industrial-maintenance-team.jpeg"
      heroImageAlt="Industrial maintenance personnel carrying out equipment maintenance work"

      introEyebrow="Industrial Maintenance & Repair"
      introTitle="Keeping Industrial Equipment and Facilities in Good Condition"
      introParagraphs={[
        "The performance and reliability of industrial facilities depend on properly maintained equipment, operating systems and infrastructure. Regular maintenance helps identify developing problems, reduce avoidable equipment downtime and maintain efficient operations.",
        "Kaotheem Energy Services provides industrial maintenance and repair services for oil and gas facilities and other industrial environments in Nigeria. Our services cover preventive maintenance, corrective maintenance, equipment repairs, shutdown maintenance and general industrial maintenance activities.",
        "We approach each assignment according to the equipment involved, its operating condition, project specifications and site requirements. Our objective is to deliver practical maintenance solutions that support equipment reliability, facility performance and safe working practices.",
      ]}
      introImage="/images/services/industrial-equipment-maintenance-repair.webp"
      introImageAlt="Industrial equipment undergoing maintenance and repair"

      capabilitiesEyebrow="Our Maintenance Capabilities"
      capabilitiesTitle="Industrial Maintenance and Repair Solutions"
      capabilitiesDescription="Our maintenance services address equipment condition, operational requirements and planned facility maintenance needs across industrial environments."
      capabilities={[
        {
          number: "01",
          title: "Preventive Maintenance",
          description:
            "Planned maintenance activities designed to identify potential equipment problems, reduce unexpected failures and maintain reliable equipment operation.",
        },
        {
          number: "02",
          title: "Corrective Maintenance",
          description:
            "Maintenance work carried out to address identified equipment faults, defects and operational problems and restore equipment to the required working condition.",
        },
        {
          number: "03",
          title: "Industrial Equipment Repairs",
          description:
            "Repair and maintenance of industrial equipment and components based on their condition, technical requirements and the agreed scope of work.",
        },
        {
          number: "04",
          title: "Shutdown and Turnaround Maintenance",
          description:
            "Planned maintenance activities during industrial shutdowns and turnaround periods to address equipment and facility maintenance requirements.",
        },
        {
          number: "05",
          title: "Equipment Condition Inspection",
          description:
            "Inspection activities to assess equipment condition, identify visible defects and help determine appropriate maintenance requirements.",
        },
        {
          number: "06",
          title: "General Industrial Maintenance",
          description:
            "Maintenance activities for industrial facilities, equipment and associated operating systems to support ongoing facility performance.",
        },
      ]}

      applicationsEyebrow="Industries We Serve"
      applicationsTitle="Maintenance Services Across Industrial Sectors"
      applicationsDescription="Our industrial maintenance and repair services are relevant to facilities and operations that depend on reliable equipment and infrastructure."
      applications={[
        "Oil and Gas Facilities",
        "Offshore Installations",
        "Industrial Processing Plants",
        "Petrochemical Facilities",
        "Marine and Offshore Infrastructure",
        "Manufacturing Facilities",
      ]}

      relatedTitle="Explore Related Services"
      relatedDescription="Discover other Kaotheem services that complement industrial maintenance, equipment reliability and asset integrity."
      relatedLinks={[
        {
          title: "Mechanical Services",
          description:
            "Mechanical services for industrial equipment, machinery and related systems.",
          href: "/services/mechanical",
        },
        {
          title: "Asset Integrity & Inspection",
          description:
            "Inspection and asset integrity services to help assess equipment and structural condition.",
          href: "/services/asset-integrity",
        },
        {
          title: "Fabric Maintenance",
          description:
            "Maintenance of industrial structures, surfaces and protective coating systems.",
          href: "/services/fabric-maintenance",
        },
      ]}

      faqs={faqs}

      finalTitle="Looking for Industrial Maintenance and Repair Services?"
      finalDescription="Speak with Kaotheem Energy Services about your equipment repairs, preventive maintenance, shutdown maintenance or industrial facility requirements. Email info@kaotheem.com to discuss your project."
    />
  );
}
