import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Industrial Maintenance & Repair Services in Nigeria | Kaotheem",
  description:
    "Kaotheem Energy Services provides preventive maintenance, corrective maintenance, industrial equipment repairs, shutdown maintenance and inspection services in Nigeria.",
  alternates: {
    canonical: "/services/maintenance-repair",
  },
  openGraph: {
    title: "Industrial Maintenance & Repair Services in Nigeria | Kaotheem",
    description:
      "Explore Kaotheem's preventive maintenance, corrective maintenance, equipment repair and shutdown maintenance services for industrial facilities.",
    url: "/services/maintenance-repair",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What maintenance services does Kaotheem provide?",
    answer:
      "Kaotheem provides preventive maintenance, corrective maintenance, equipment repairs, shutdown maintenance, equipment inspection and general industrial maintenance.",
  },
  {
    question: "What is preventive maintenance?",
    answer:
      "Preventive maintenance involves planned activities designed to reduce unexpected equipment problems and support reliable operation.",
  },
  {
    question: "Does Kaotheem provide industrial equipment repairs?",
    answer:
      "Yes. We undertake repairs of industrial equipment and components based on their condition and operational requirements.",
  },
  {
    question: "Does Kaotheem provide shutdown maintenance?",
    answer:
      "Yes. Our services include maintenance activities during planned facility shutdowns and industrial turnaround operations.",
  },
  {
    question: "How can I request maintenance services?",
    answer:
      "Email info@kaotheem.com with your equipment details, facility location and maintenance requirements.",
  },
];

export default function MaintenanceRepairPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Industrial Maintenance"
      title="Maintenance &"
      highlightedTitle="Repair"
      description="Industrial preventive maintenance, corrective maintenance, equipment repairs and shutdown maintenance services for oil and gas and industrial facilities."
      heroImage="/images/industrial-maintenance-team.jpeg"
      heroImageAlt="Industrial maintenance team"
      introEyebrow="Maintenance & Repair"
      introTitle="Supporting Equipment Reliability"
      introParagraphs={[
        "Regular maintenance is essential for the safe and reliable operation of industrial equipment and facilities. Kaotheem Energy Services undertakes maintenance and repair works for industrial and oil and gas operations in Nigeria.",
        "Our services include preventive maintenance, corrective maintenance, equipment repairs, shutdown maintenance, equipment inspection and general industrial maintenance.",
        "We carry out maintenance activities according to equipment condition, project specifications, site requirements and applicable safety procedures.",
      ]}
      introImage="/images/services/industrial-equipment-maintenance-repair.webp"
      introImageAlt="Industrial equipment maintenance and repair work"
      capabilitiesEyebrow="Our Capabilities"
      capabilitiesTitle="Our Maintenance & Repair Capabilities"
      capabilitiesDescription="Comprehensive maintenance and repair services to support industrial equipment performance and facility reliability."
      capabilities={[
        {
          number: "01",
          title: "Preventive Maintenance",
          description:
            "Planned maintenance activities designed to reduce unexpected equipment problems and support reliable operation.",
        },
        {
          number: "02",
          title: "Corrective Maintenance",
          description:
            "Maintenance work to address identified equipment faults, defects and operational issues.",
        },
        {
          number: "03",
          title: "Equipment Repairs",
          description:
            "Repair of industrial equipment and components based on their condition and operational requirements.",
        },
        {
          number: "04",
          title: "Shutdown Maintenance",
          description:
            "Maintenance activities during planned facility shutdowns and industrial turnaround operations.",
        },
        {
          number: "05",
          title: "Equipment Inspection",
          description:
            "Inspection of industrial equipment to assess its condition and identify maintenance requirements.",
        },
        {
          number: "06",
          title: "General Industrial Maintenance",
          description:
            "Maintenance of industrial facilities, equipment and operating systems.",
        },
      ]}
      applicationsEyebrow="Where We Work"
      applicationsTitle="Industrial Applications"
      applicationsDescription="Maintenance support across different industrial operating environments."
      applications={[
        "Oil and Gas Facilities",
        "Offshore Installations",
        "Industrial Plants",
        "Processing Facilities",
        "Marine Infrastructure",
        "Manufacturing Facilities",
      ]}
      relatedTitle="Explore Related Services"
      relatedDescription="Explore other services that support equipment performance and facility integrity."
      relatedLinks={[
        {
          title: "Mechanical Services",
          description: "Mechanical equipment and maintenance support.",
          href: "/services/mechanical",
        },
        {
          title: "Asset Integrity & Inspection",
          description: "Inspection and asset integrity services.",
          href: "/services/asset-integrity",
        },
        {
          title: "Fabric Maintenance",
          description: "Industrial surface and structural maintenance support.",
          href: "/services/fabric-maintenance",
        },
      ]}
      faqs={faqs}
      finalTitle="Need Maintenance or Repair Support?"
      finalDescription="Contact our team to discuss your equipment and facility maintenance requirements."
    />
  );
}
