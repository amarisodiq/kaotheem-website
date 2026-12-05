import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Asset Integrity Services in Nigeria | Kaotheem",
  description:
    "Kaotheem Energy Services provides asset integrity inspection, condition assessment and conventional and advanced NDT services for oil and gas, marine and industrial facilities in Nigeria.",
  alternates: {
    canonical: "/services/asset-integrity",
  },
  openGraph: {
    title: "Asset Integrity Services in Nigeria | Kaotheem",
    description:
      "Explore asset integrity inspection, condition assessment and non-destructive testing services by Kaotheem Energy Services Ltd.",
    url: "/services/asset-integrity",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What is asset integrity inspection?",
    answer:
      "Asset integrity inspection involves examining industrial equipment, structures and facilities to assess their condition, identify defects and support safe and reliable operations.",
  },
  {
    question: "Which industries does Kaotheem support?",
    answer:
      "Kaotheem Energy Services supports clients in the oil and gas, marine, petrochemical, power generation and wider industrial sectors.",
  },
  {
    question: "What NDT methods are used for asset integrity inspection?",
    answer:
      "Depending on the inspection requirements, conventional and advanced NDT methods may include UT, RT, MT, PT, ET, PAUT, TOFD, PEC, ACFM and other specialised techniques.",
  },
  {
    question: "What equipment and structures can Kaotheem inspect?",
    answer:
      "Our inspection services cover pipelines, storage tanks, pressure vessels, structural steel and other industrial equipment.",
  },
  {
    question: "How can I request an asset integrity inspection?",
    answer:
      "Contact Kaotheem Energy Services at info@kaotheem.com with your equipment details and inspection requirements to discuss your project.",
  },
];

export default function AssetIntegrityPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Inspection & Asset Reliability"
      title="Asset Integrity"
      highlightedTitle="& Inspection Services"
      description="Asset integrity inspection and condition assessment services supporting the safety, reliability and operational performance of industrial equipment and facilities."
      heroImage="/images/services/ultrasonic-tank-inspection.webp"
      heroImageAlt="Industrial facility and equipment"
      introEyebrow="Asset Integrity & Inspection"
      introTitle="Asset Integrity Inspection & Condition Assessment."
      introParagraphs={[
        "Asset integrity is essential to the safe and reliable operation of industrial equipment, structures and facilities. Kaotheem Energy Services provides asset integrity and inspection support for the oil and gas, marine and industrial sectors in Nigeria.",
        "Our services combine conventional and advanced non-destructive testing (NDT) with inspection activities to help identify material discontinuities, assess equipment condition and provide information that supports maintenance planning.",
        "We tailor inspection support to the type of asset, operating environment and specific requirements of each project, helping clients make informed decisions about equipment condition and operational reliability.",
      ]}
      introImage="/images/services/asset-integrity-inspection.webp"
      introImageAlt="Asset integrity inspection and non-destructive testing"
      capabilitiesEyebrow="Our Asset Integrity Capabilities"
      capabilitiesTitle="Asset Integrity & Inspection Capabilities."
      capabilitiesDescription="Explore our inspection and non-destructive testing capabilities for evaluating industrial assets and supporting equipment reliability."
      capabilities={[
        {
          number: "01",
          title: "Asset Condition Assessment",
          description:
            "Inspection activities to evaluate the condition of industrial equipment, components and structures.",
        },
        {
          number: "02",
          title: "Conventional & Advanced NDT",
          description:
            "Non-destructive testing using methods such as UT, MT, PT, RT, PAUT, TOFD and other applicable techniques.",
        },
        {
          number: "03",
          title: "Defect Detection & Evaluation",
          description:
            "Inspection to identify and evaluate discontinuities, corrosion-related indications and other material conditions.",
        },
        {
          number: "04",
          title: "Equipment Condition Monitoring",
          description:
            "Inspection activities that provide information about equipment condition and help support maintenance decisions.",
        },
        {
          number: "05",
          title: "Industrial Equipment Inspection",
          description:
            "Inspection support for equipment, pipelines, tanks, pressure vessels and other industrial assets.",
        },
        {
          number: "06",
          title: "Inspection & Maintenance Support",
          description:
            "NDT and inspection information to help organisations plan maintenance and support operational reliability.",
        },
      ]}
      applicationsEyebrow="Industries We Support"
      applicationsTitle="Inspection Across Critical Industrial Sectors."
      applicationsDescription="Our asset integrity and inspection services support equipment and facilities across key industries, based on their specific inspection requirements."
      applications={[
        "Oil & Gas",
        "Marine",
        "Petrochemical",
        "Power Generation",
        "Industrial Facilities",
      ]}
      relatedTitle="Explore Our Inspection Services."
      relatedDescription="Learn more about the conventional and advanced non-destructive testing methods available through Kaotheem Energy Services."
      relatedLinks={[
        {
          title: "Conventional NDT",
          description:
            "Visual, ultrasonic, magnetic particle, penetrant testing and other conventional inspection methods.",
          href: "/services/conventional-ndt",
        },
        {
          title: "Advanced NDT",
          description:
            "Specialised inspection methods including PAUT, TOFD, PEC, LRUT and other advanced techniques.",
          href: "/services/advanced-ndt",
        },
      ]}
      finalTitle="Need Asset Integrity & Inspection Support?"
      finalDescription="Speak with Kaotheem Energy Services about your equipment, facility and non-destructive testing requirements."
      faqs={faqs}
    />
  );
}
