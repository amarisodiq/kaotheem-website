import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Instrumentation Services in Nigeria | Kaotheem",
  description:
    "Kaotheem Energy Services provides industrial instrument installation, calibration, maintenance, inspection, control system services and troubleshooting for oil and gas and industrial facilities in Nigeria.",
  alternates: {
    canonical: "/services/instrumentation",
  },
  openGraph: {
    title: "Instrumentation Services in Nigeria | Kaotheem",
    description:
      "Explore Kaotheem's industrial instrumentation installation, calibration, maintenance, inspection and control system services in Nigeria.",
    url: "/services/instrumentation",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What instrumentation services does Kaotheem provide?",
    answer:
      "Kaotheem provides instrument installation, calibration, maintenance, control system services, instrument inspection and troubleshooting.",
  },
  {
    question: "Does Kaotheem provide instrument calibration?",
    answer:
      "Yes. We provide calibration services for industrial instruments to verify measurement accuracy against defined requirements.",
  },
  {
    question: "Does Kaotheem handle instrumentation maintenance?",
    answer:
      "Yes. Our services include instrumentation maintenance, inspection and troubleshooting.",
  },
  {
    question: "Which industries does Kaotheem serve?",
    answer:
      "Our instrumentation services support oil and gas facilities, offshore installations, processing plants, petrochemical facilities, power generation and industrial manufacturing.",
  },
  {
    question: "How can I request instrumentation services?",
    answer:
      "Email info@kaotheem.com with your project details and instrumentation requirements.",
  },
];

export default function InstrumentationServicesPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Industrial Engineering"
      title="Instrumentation"
      highlightedTitle="Services"
description="Industrial instrumentation installation, calibration, maintenance, inspection and troubleshooting for process monitoring and control systems."      heroImage="/images/industrial-tube-inspection.jpeg"
      heroImageAlt="Industrial process equipment"
      introEyebrow="Instrumentation Services"
      introTitle="Supporting Process Monitoring and Control"
      introParagraphs={[
        "Instrumentation systems are essential for monitoring, measuring and controlling industrial processes. Kaotheem Energy Services undertakes instrumentation works for industrial and oil and gas facilities in Nigeria.",
        "Our services include instrument installation, calibration, maintenance, control system services, instrument inspection and troubleshooting.",
        "We execute instrumentation activities according to project specifications, equipment requirements, site conditions and applicable safety procedures.",
      ]}
      introImage="/images/services/industrial-instrumentation-calibration.webp"
      introImageAlt="Industrial instrumentation calibration and maintenance"
      capabilitiesEyebrow="Our Capabilities"
      capabilitiesTitle="Our Instrumentation Capabilities"
      capabilitiesDescription="Complete instrumentation services for industrial installations, measurement systems and process control equipment."
      capabilities={[
        {
          number: "01",
          title: "Instrument Installation",
          description:
            "Installation of industrial instruments, measurement devices and associated equipment.",
        },
        {
          number: "02",
          title: "Instrument Calibration",
          description:
            "Calibration of industrial instruments to verify measurement accuracy against defined requirements.",
        },
        {
          number: "03",
          title: "Instrumentation Maintenance",
          description:
            "Maintenance of instruments and process measurement systems to support reliable operation.",
        },
        {
          number: "04",
          title: "Control System Services",
          description:
            "Instrumentation services for industrial monitoring and process control systems.",
        },
        {
          number: "05",
          title: "Instrument Inspection",
          description:
            "Inspection of instruments and installations to assess their condition and identify potential issues.",
        },
        {
          number: "06",
          title: "Instrumentation Troubleshooting",
          description:
            "Identification and troubleshooting of instrumentation faults and performance issues.",
        },
      ]}
      applicationsEyebrow="Where We Work"
      applicationsTitle="Industrial Applications"
      applicationsDescription="Instrumentation support across process-driven industrial environments."
      applications={[
        "Oil and Gas Facilities",
        "Offshore Installations",
        "Processing Plants",
        "Petrochemical Facilities",
        "Power Generation",
        "Industrial Manufacturing",
      ]}
      relatedTitle="Explore Related Services"
      relatedDescription="Explore other engineering services that support industrial operations."
      relatedLinks={[
        {
          title: "Electrical Services",
          description: "Electrical installation and maintenance support.",
          href: "/services/electrical",
        },
        {
          title: "Mechanical Services",
          description: "Mechanical equipment and maintenance support.",
          href: "/services/mechanical",
        },
        {
          title: "Engineering & Procurement",
          description: "Engineering and procurement support.",
          href: "/services/engineering-procurement",
        },
      ]}
      faqs={faqs}
      finalTitle="Need Instrumentation Support?"
      finalDescription="Contact our team to discuss your instrumentation and process system requirements."
    />
  );
}
