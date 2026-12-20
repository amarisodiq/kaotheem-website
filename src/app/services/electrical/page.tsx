import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Industrial Electrical Services in Nigeria",
  description:
    "Kaotheem Energy Services provides industrial electrical services in Nigeria, including electrical installation, maintenance, inspection, troubleshooting, cable installation and electrical repairs.",
  alternates: {
    canonical: "/services/electrical",
  },
  openGraph: {
    title: "Industrial Electrical Services in Nigeria",
    description:
      "Explore electrical installation, maintenance, inspection, troubleshooting and repair services for industrial and oil and gas facilities in Nigeria.",
    url: "/services/electrical",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What electrical services does Kaotheem Energy Services provide?",
    answer:
      "Kaotheem provides industrial electrical services covering electrical installation, maintenance, inspection, troubleshooting, cable and wiring works, and electrical repairs, depending on project requirements.",
  },
  {
    question: "Does Kaotheem provide industrial electrical installation?",
    answer:
      "Yes. Kaotheem undertakes electrical installation works for industrial facilities and projects in line with the agreed project scope, technical specifications and site requirements.",
  },
  {
    question: "Does Kaotheem provide electrical maintenance and repairs?",
    answer:
      "Yes. Our electrical services include maintenance activities, fault identification, troubleshooting and repair of electrical systems and equipment.",
  },
  {
    question: "Can Kaotheem carry out electrical inspections?",
    answer:
      "Electrical inspection activities can be undertaken to assess the visible condition of installations and identify potential defects or maintenance requirements, according to the agreed inspection scope.",
  },
  {
    question:
      "Which industries can benefit from Kaotheem's electrical services?",
    answer:
      "Our industrial electrical services are relevant to oil and gas facilities, offshore installations, processing plants, manufacturing environments and other industrial infrastructure.",
  },
  {
    question: "How can I request electrical services in Nigeria?",
    answer:
      "Contact Kaotheem Energy Services at info@kaotheem.com with your project location, electrical requirements and scope of work. Our team can review your enquiry and discuss the next steps.",
  },
];

export default function ElectricalServicesPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Industrial Engineering Services"
      title="Electrical"
      highlightedTitle="Services"
      description="Industrial electrical installation, maintenance, inspection and repair services for oil and gas facilities, offshore installations and industrial operations in Nigeria. We address electrical system and equipment requirements in line with project specifications and site conditions."

      heroImage="/images/electrical-inspection.jpeg"
      heroImageAlt="Electrical inspection and maintenance work in an industrial environment"

      introEyebrow="Industrial Electrical Services"
      introTitle="Supporting Safe and Reliable Electrical Systems"
      introParagraphs={[
        "Electrical systems play an important role in the operation of industrial facilities, machinery and infrastructure. Proper installation, inspection and maintenance help support equipment performance, operational reliability and workplace safety.",
        "Kaotheem Energy Services provides electrical services for industrial and oil and gas projects in Nigeria. Our work covers electrical installation, maintenance, inspection, troubleshooting, cable and wiring activities, and electrical repairs.",
        "We approach each assignment based on the electrical systems involved, project specifications, equipment requirements and site conditions. Our focus is on delivering practical electrical solutions that meet the agreed scope of work and applicable safety requirements.",
      ]}
      introImage="/images/services/industrial-electrical-inspection.webp"
      introImageAlt="Industrial electrical equipment inspection and maintenance"

      capabilitiesEyebrow="Our Electrical Capabilities"
      capabilitiesTitle="Electrical Installation, Maintenance and Repair"
      capabilitiesDescription="Electrical services designed around the needs of industrial facilities, equipment and infrastructure projects."
      capabilities={[
        {
          number: "01",
          title: "Electrical Installation",
          description:
            "Installation of electrical systems, components and associated equipment for industrial facilities, based on project specifications and technical requirements.",
        },
        {
          number: "02",
          title: "Electrical Maintenance",
          description:
            "Maintenance of electrical installations and equipment to help maintain reliable operation and identify developing faults.",
        },
        {
          number: "03",
          title: "Electrical Inspection",
          description:
            "Inspection of electrical installations and components to assess their condition and identify visible defects or maintenance requirements.",
        },
        {
          number: "04",
          title: "Electrical Troubleshooting",
          description:
            "Identification and investigation of electrical faults and operational issues affecting equipment and electrical systems.",
        },
        {
          number: "05",
          title: "Cable Installation and Wiring",
          description:
            "Cable installation, wiring activities and associated electrical works for industrial installations and project environments.",
        },
        {
          number: "06",
          title: "Electrical Repairs",
          description:
            "Repair and maintenance of electrical components and equipment according to their condition and the agreed project scope.",
        },
      ]}

      applicationsEyebrow="Industries We Serve"
      applicationsTitle="Electrical Services Across Industrial Sectors"
      applicationsDescription="Supporting electrical requirements across industrial facilities and infrastructure where dependable electrical systems are essential."
      applications={[
        "Oil and Gas Facilities",
        "Offshore Installations",
        "Industrial Processing Plants",
        "Petrochemical Facilities",
        "Power Generation Facilities",
        "Manufacturing and Commercial Infrastructure",
      ]}

      relatedTitle="Explore Related Services"
      relatedDescription="Discover other Kaotheem engineering and maintenance services that complement our electrical solutions."
      relatedLinks={[
        {
          title: "Instrumentation Services",
          description:
            "Industrial instrumentation services for process measurement, monitoring and control systems.",
          href: "/services/instrumentation",
        },
        {
          title: "Mechanical Services",
          description:
            "Mechanical services for industrial equipment, machinery and related systems.",
          href: "/services/mechanical",
        },
        {
          title: "Fabrication / Maintenance & Repair",
          description:
            "Industrial maintenance and repair services for equipment and facilities.",
          href: "/services/fabrication-maintenance-repair",
        },
      ]}

      faqs={faqs}

      finalTitle="Looking for Industrial Electrical Services?"
      finalDescription="Contact Kaotheem Energy Services to discuss your electrical installation, maintenance, inspection or repair requirements. Email info@kaotheem.com to discuss your project."
    />
  );
}
