import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Ship Chartering Services in Nigeria",
  description:
    "Kaotheem Energy Services provides ship chartering services for offshore, marine, oil and gas and industrial operations, helping clients source suitable vessels for project requirements in Nigeria.",
  alternates: {
    canonical: "/services/ship-chartering",
  },
  openGraph: {
    title: "Ship Chartering Services | Kaotheem",
    description:
      "Vessel chartering solutions for offshore operations, marine transportation and oil and gas projects in Nigeria.",
    url: "/services/ship-chartering",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What is ship chartering?",
    answer:
      "Ship chartering is the arrangement of hiring a vessel for a specific period, voyage or operational requirement. The arrangement depends on the vessel type, intended use and agreed charter terms.",
  },
  {
    question: "What types of vessels can be chartered?",
    answer:
      "Vessel requirements may include offshore support vessels, platform supply vessels, anchor handling tug supply vessels, crew boats, utility vessels and other marine vessels, subject to availability.",
  },
  {
    question: "Does Kaotheem support offshore vessel chartering?",
    answer:
      "Kaotheem Energy Services provides vessel chartering services for offshore and oil and gas project requirements. Vessel selection is based on client specifications and operational needs.",
  },
  {
    question: "How is a suitable vessel selected?",
    answer:
      "Vessel selection considers operational purpose, capacity, technical specifications, operating location, availability and applicable project requirements.",
  },
  {
    question: "Can vessels be chartered for specific project durations?",
    answer:
      "Chartering requirements can be discussed based on the intended operation, project schedule and agreed commercial terms.",
  },
  {
    question: "How can I request a vessel charter?",
    answer:
      "Contact Kaotheem Energy Services at info@kaotheem.com with your vessel type, operating location, intended use and required charter period.",
  },
];

export default function ShipCharteringPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Marine & Offshore Solutions"
      title="Ship"
      highlightedTitle="Chartering"
      description="Vessel chartering services for offshore operations, marine transportation and oil and gas projects, helping clients identify suitable vessels for their operational requirements."

      heroImage="/images/services/commercial-ship-chartering-maritime-transport.webp"
      heroImageAlt="Commercial ship chartering and maritime transportation for offshore operations"

      introEyebrow="Ship Chartering"
      introTitle="Vessel Solutions for Marine & Offshore Operations"
      introParagraphs={[
        "Marine vessels play an important role in offshore operations, personnel transportation, cargo movement and the delivery of essential project support. Selecting suitable vessels is important for meeting operational requirements and project schedules.",
        "Kaotheem Energy Services provides ship chartering services for marine, offshore and oil and gas operations. We work with client requirements to identify suitable vessel options based on operational needs, technical specifications, location and availability.",
        "Our chartering approach considers vessel suitability, intended use, project duration and commercial requirements to support the vessel selection and chartering process.",
      ]}
      introImage="/images/services/container-ship-port-chartering.webp"
      introImageAlt="Container ship and port operations for vessel chartering and maritime transportation"

      capabilitiesEyebrow="Our Capabilities"
      capabilitiesTitle="Marine Vessel Chartering Solutions"
      capabilitiesDescription="Vessel chartering arrangements tailored to offshore, marine transportation and industrial project requirements."
      capabilities={[
        {
          number: "01",
          title: "Offshore Support Vessels",
          description:
            "Chartering arrangements for vessels supporting offshore installations, marine logistics and oil and gas operations.",
        },
        {
          number: "02",
          title: "Platform Supply Vessels",
          description:
            "Vessel sourcing for the transportation of equipment, materials, supplies and operational cargo to offshore facilities.",
        },
        {
          number: "03",
          title: "Anchor Handling Tug Supply Vessels",
          description:
            "Vessel sourcing for offshore support requirements involving anchor handling, towing and associated marine operations.",
        },
        {
          number: "04",
          title: "Crew Boats & Personnel Transport",
          description:
            "Vessel chartering options for personnel transportation and crew transfer requirements in marine and offshore environments.",
        },
        {
          number: "05",
          title: "Vessel Sourcing & Selection",
          description:
            "Identification of suitable vessel options based on technical specifications, operational requirements, location and availability.",
        },
        {
          number: "06",
          title: "Charter Coordination",
          description:
            "Coordination of vessel requirements, charter enquiries and relevant arrangements in line with agreed project and commercial terms.",
        },
      ]}

      applicationsEyebrow="Who We Support"
      applicationsTitle="Marine & Offshore Industries"
      applicationsDescription="Ship chartering solutions for organisations involved in marine transportation, offshore support and industrial operations."
      applications={[
        "Oil and Gas Operators",
        "Offshore Contractors",
        "Marine Operators",
        "Vessel Owners",
        "Offshore Project Contractors",
        "Marine Logistics Companies",
      ]}

      relatedTitle="Explore Related Services"
      relatedDescription="Explore other services supporting marine operations, vessel management and offshore workforce requirements."
      relatedLinks={[
        {
          title: "Ship Management",
          description: "Management support for marine vessels and operations.",
          href: "/services/ship-management",
        },
        {
          title: "Crewing Services",
          description: "Marine and offshore personnel supply services.",
          href: "/services/crewing-services",
        },
        {
          title: "Manpower Supply",
          description: "Personnel supply for industrial and offshore projects.",
          href: "/services/manpower-supply",
        },
      ]}

      faqs={faqs}

      finalTitle="Looking for a Vessel to Charter?"
      finalDescription="Contact Kaotheem Energy Services with your vessel specifications, operating location and charter requirements."
    />
  );
}
