import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Electrical Services in Nigeria | Kaotheem",
  description:
    "Kaotheem Energy Services provides industrial electrical installation, maintenance, inspection, troubleshooting, cable and wiring support for industrial and oil and gas facilities in Nigeria.",
  alternates: {
    canonical: "/services/electrical",
  },
  openGraph: {
    title: "Electrical Services in Nigeria | Kaotheem",
    description:
      "Explore Kaotheem's electrical installation, maintenance, inspection and repair support for industrial facilities in Nigeria.",
    url: "/services/electrical",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What electrical services does Kaotheem provide?",
    answer:
      "Kaotheem provides electrical installation, maintenance, inspection, troubleshooting, cable and wiring works, and electrical repairs.",
  },
  {
    question: "Does Kaotheem handle industrial electrical installation?",
    answer:
      "Yes. We undertake electrical installation works for industrial facilities and projects.",
  },
  {
    question: "Does Kaotheem provide electrical maintenance and repairs?",
    answer:
      "Yes. Our services include electrical maintenance, fault troubleshooting and repair of electrical systems and equipment.",
  },
  {
    question: "Which industries does Kaotheem serve?",
    answer:
      "Our electrical services support oil and gas facilities, offshore installations, industrial plants, processing facilities and other infrastructure environments.",
  },
  {
    question: "How can I request electrical services?",
    answer:
      "Email info@kaotheem.com with your project details and electrical requirements to discuss your needs.",
  },
];

export default function ElectricalServicesPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Industrial Engineering"
      title="Electrical"
      highlightedTitle="Services"
      description="Electrical service support for industrial facilities, equipment and infrastructure across demanding operating environments."
      heroImage="/images/electrical-inspection.jpeg"
      heroImageAlt="Electrical inspection work"
      introEyebrow="Electrical Services"
      introTitle="Supporting Reliable Electrical Systems"
      introParagraphs={[
        "Electrical systems are essential to the safe and reliable operation of industrial facilities, equipment and infrastructure. Kaotheem Energy Services undertakes electrical works for industrial and oil and gas projects in Nigeria.",
        "Our services cover electrical installation, maintenance, inspection, troubleshooting, cable and wiring works, and electrical repairs.",
        "We execute electrical activities according to project specifications, equipment requirements, site conditions and applicable safety procedures.",
      ]}
      introImage="/images/services/industrial-electrical-inspection.webp"
      introImageAlt="Industrial electrical inspection and maintenance"
      capabilitiesEyebrow="Our Capabilities"
      capabilitiesTitle="Our Electrical Capabilities"
      capabilitiesDescription="Our electrical support activities can be tailored to the requirements of industrial installations and projects."
      capabilities={[
        {
          number: "01",
          title: "Electrical Installation",
          description:
            "Installation of electrical systems, components and associated equipment for industrial facilities.",
        },
        {
          number: "02",
          title: "Electrical Maintenance",
          description:
            "Maintenance of electrical systems and equipment to support reliable operation.",
        },
        {
          number: "03",
          title: "Electrical Inspection",
          description:
            "Inspection of electrical installations to assess their condition and identify potential issues.",
        },
        {
          number: "04",
          title: "Equipment Troubleshooting",
          description:
            "Identification and troubleshooting of faults in electrical equipment and systems.",
        },
        {
          number: "05",
          title: "Cable and Wiring",
          description:
            "Cable installation, wiring and associated electrical works.",
        },
        {
          number: "06",
          title: "Electrical Repairs",
          description:
            "Repair of electrical systems, components and equipment based on project requirements.",
        },
      ]}
      applicationsEyebrow="Where We Work"
      applicationsTitle="Industrial Applications"
      applicationsDescription="Electrical services for a range of industrial and infrastructure environments."
      applications={[
        "Oil and Gas Facilities",
        "Offshore Installations",
        "Industrial Plants",
        "Processing Facilities",
        "Power Generation Facilities",
        "Commercial Infrastructure",
      ]}
      relatedTitle="Explore Related Services"
      relatedDescription="Explore other engineering and maintenance services."
      relatedLinks={[
        {
          title: "Instrumentation Services",
          description: "Support for industrial instrumentation systems.",
          href: "/services/instrumentation",
        },
        {
          title: "Mechanical Services",
          description: "Mechanical equipment and maintenance support.",
          href: "/services/mechanical",
        },
        {
          title: "Maintenance & Repair",
          description: "Industrial maintenance and repair support.",
          href: "/services/maintenance-repair",
        },
      ]}
      faqs={faqs}
      finalTitle="Need Electrical Service Support?"
      finalDescription="Contact our team to discuss your electrical project and facility requirements."
    />
  );
}
