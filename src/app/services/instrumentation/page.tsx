import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Industrial Instrumentation Services in Nigeria",
  description:
    "Kaotheem Energy Services provides industrial instrumentation services in Nigeria, including instrument installation, calibration, maintenance, inspection and troubleshooting for oil and gas and industrial facilities.",
  alternates: {
    canonical: "/services/instrumentation",
  },
  openGraph: {
    title: "Industrial Instrumentation Services in Nigeria",
    description:
      "Explore industrial instrument installation, calibration, maintenance, inspection and troubleshooting services by Kaotheem Energy Services in Nigeria.",
    url: "/services/instrumentation",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What instrumentation services does Kaotheem provide?",
    answer:
      "Kaotheem provides industrial instrumentation services covering instrument installation, calibration, maintenance, inspection, troubleshooting and support for process measurement and control systems.",
  },
  {
    question: "Does Kaotheem provide industrial instrument calibration?",
    answer:
      "Yes. Kaotheem provides calibration services for industrial instruments to verify their measurement performance against specified requirements. The scope depends on the instrument type and calibration requirements.",
  },
  {
    question: "Why is instrument calibration important?",
    answer:
      "Instrument calibration helps verify measurement accuracy and identify deviations that could affect process monitoring, equipment performance and operational decisions.",
  },
  {
    question: "Does Kaotheem provide instrumentation maintenance?",
    answer:
      "Yes. Our instrumentation services include maintenance, inspection and troubleshooting of industrial instruments and associated measurement systems.",
  },
  {
    question: "Which industries require instrumentation services?",
    answer:
      "Instrumentation services are important across oil and gas facilities, offshore installations, processing plants, petrochemical facilities, power generation and industrial manufacturing environments.",
  },
  {
    question: "How can I request instrumentation services in Nigeria?",
    answer:
      "Contact Kaotheem Energy Services at info@kaotheem.com with details of your facility, instrument types, project location and service requirements. Our team can review your enquiry and discuss the next steps.",
  },
];

export default function InstrumentationServicesPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Industrial Engineering Services"
      title="Instrumentation"
      highlightedTitle="Services"
      description="Industrial instrumentation installation, calibration, maintenance, inspection and troubleshooting for oil and gas facilities, processing plants and industrial operations in Nigeria. We support measurement and process control requirements to help maintain reliable industrial systems."

      heroImage="/images/industrial-tube-inspection.jpeg"
      heroImageAlt="Industrial process equipment and instrumentation environment"

      introEyebrow="Industrial Instrumentation"
      introTitle="Supporting Accurate Measurement and Process Control"
      introParagraphs={[
        "Instrumentation systems play an important role in monitoring, measuring and controlling industrial processes. They provide information about operating conditions such as pressure, temperature, flow and level, helping operators monitor equipment and manage industrial operations.",
        "Kaotheem Energy Services provides instrumentation services for oil and gas facilities and other industrial environments in Nigeria. Our services cover instrument installation, calibration, maintenance, inspection, troubleshooting and associated process measurement activities.",
        "We approach each assignment according to the instrument type, technical specifications, operating conditions and project requirements. Our focus is on supporting dependable measurement systems and effective process monitoring.",
      ]}
      introImage="/images/services/industrial-instrumentation-calibration.webp"
      introImageAlt="Industrial instrument calibration and maintenance work"

      capabilitiesEyebrow="Our Instrumentation Capabilities"
      capabilitiesTitle="Industrial Instrumentation and Control Solutions"
      capabilitiesDescription="Instrumentation services for industrial measurement devices, process monitoring equipment and associated control systems."
      capabilities={[
        {
          number: "01",
          title: "Instrument Installation",
          description:
            "Installation of industrial instruments, measurement devices and associated components according to project specifications and equipment requirements.",
        },
        {
          number: "02",
          title: "Instrument Calibration",
          description:
            "Calibration of industrial instruments to verify measurement performance and identify deviations against defined calibration requirements.",
        },
        {
          number: "03",
          title: "Instrumentation Maintenance",
          description:
            "Maintenance of industrial instruments and process measurement equipment to support reliable operation and performance.",
        },
        {
          number: "04",
          title: "Process Control System Support",
          description:
            "Instrumentation-related support for industrial monitoring and process control systems, based on project requirements.",
        },
        {
          number: "05",
          title: "Instrument Inspection",
          description:
            "Inspection of instruments and associated installations to assess their condition and identify potential defects or maintenance needs.",
        },
        {
          number: "06",
          title: "Instrumentation Troubleshooting",
          description:
            "Investigation of instrumentation faults, abnormal readings and measurement performance issues affecting industrial processes.",
        },
      ]}

      applicationsEyebrow="Industries We Serve"
      applicationsTitle="Instrumentation Across Industrial Sectors"
      applicationsDescription="Supporting measurement, monitoring and control requirements across process-driven industrial environments."
      applications={[
        "Oil and Gas Facilities",
        "Offshore Installations",
        "Oil and Gas Processing Plants",
        "Petrochemical Facilities",
        "Power Generation Facilities",
        "Industrial Manufacturing",
      ]}

      relatedTitle="Explore Related Services"
      relatedDescription="Discover other Kaotheem engineering services that complement industrial instrumentation and process operations."
      relatedLinks={[
        {
          title: "Electrical Services",
          description:
            "Electrical installation, maintenance, inspection and repair services for industrial facilities.",
          href: "/services/electrical",
        },
        {
          title: "Mechanical Services",
          description:
            "Mechanical equipment, machinery and industrial maintenance services.",
          href: "/services/mechanical",
        },
        {
          title: "Engineering & Procurement",
          description:
            "Engineering solutions and procurement support for industrial projects.",
          href: "/services/engineering-procurement",
        },
      ]}

      faqs={faqs}

      finalTitle="Looking for Industrial Instrumentation Services?"
      finalDescription="Contact Kaotheem Energy Services to discuss instrument installation, calibration, maintenance or process measurement requirements. Email info@kaotheem.com to discuss your project."
    />
  );
}
