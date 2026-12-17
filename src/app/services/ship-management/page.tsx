import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Ship Management Services in Nigeria",
  description:
    "Kaotheem Energy Services provides ship management support covering vessel operations, maintenance coordination, marine personnel, technical documentation and operational requirements in Nigeria.",
  alternates: {
    canonical: "/services/ship-management",
  },
  openGraph: {
    title: "Ship Management Services | Kaotheem",
    description:
      "Marine vessel management and operational support for offshore, oil and gas and commercial maritime activities in Nigeria.",
    url: "/services/ship-management",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What is ship management?",
    answer:
      "Ship management involves coordinating the technical, operational and administrative activities required to support vessel operations, maintenance and performance.",
  },
  {
    question: "What does ship management include?",
    answer:
      "Depending on the agreed scope, ship management may include vessel operational coordination, maintenance planning, crew coordination, technical documentation and support with regulatory requirements.",
  },
  {
    question: "Does ship management include crew management?",
    answer:
      "Crew coordination and personnel management can form part of a ship management arrangement, depending on the client's requirements and agreed responsibilities.",
  },
  {
    question: "Does Kaotheem provide vessel maintenance coordination?",
    answer:
      "Vessel maintenance coordination can include planning and following up on maintenance activities, technical requirements and repair-related work according to the agreed management scope.",
  },
  {
    question: "Which vessels can receive ship management services?",
    answer:
      "Management requirements may cover offshore support vessels, commercial vessels and other marine assets, depending on the vessel type and agreed service scope.",
  },
  {
    question: "How can I request ship management services?",
    answer:
      "Contact Kaotheem Energy Services at info@kaotheem.com with your vessel details, operating location and management requirements.",
  },
];

export default function ShipManagementPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Marine Operations & Management"
      title="Ship"
      highlightedTitle="Management"
      description="Marine vessel management support focused on operational coordination, technical requirements, maintenance planning and personnel-related activities for marine and offshore operations."

      heroImage="/images/services/vessel-operations-ship-management.webp"
      heroImageAlt="Marine vessel operations and ship management support for offshore and maritime activities"

      introEyebrow="Ship Management"
      introTitle="Supporting Reliable Marine Vessel Operations"
      introParagraphs={[
        "Effective ship management involves coordinating the technical, operational and administrative activities required to maintain vessel performance and support safe, reliable marine operations.",
        "Kaotheem Energy Services provides ship management support for marine, offshore and oil and gas operations. Our approach considers vessel requirements, operational responsibilities, maintenance needs and client specifications.",
        "Through coordinated management activities, technical follow-up and operational support, we help address the requirements associated with vessel operations and marine project activities.",
      ]}
      introImage="/images/services/vessel-management-marine-operations.webp"
      introImageAlt="Marine vessel management and offshore operations support"

      capabilitiesEyebrow="Our Capabilities"
      capabilitiesTitle="Marine Vessel Management Support"
      capabilitiesDescription="Management activities tailored to vessel requirements, operational responsibilities and agreed client expectations."
      capabilities={[
        {
          number: "01",
          title: "Vessel Operations Coordination",
          description:
            "Coordination of vessel-related operational activities, schedules and project requirements to support marine operations.",
        },
        {
          number: "02",
          title: "Technical Management Support",
          description:
            "Technical coordination and follow-up relating to vessel condition, equipment requirements and operational performance.",
        },
        {
          number: "03",
          title: "Maintenance Coordination",
          description:
            "Coordination of planned maintenance, repair requirements and maintenance-related activities to support vessel serviceability.",
        },
        {
          number: "04",
          title: "Crew Coordination",
          description:
            "Personnel coordination and crew-related support based on vessel requirements, job responsibilities and client specifications.",
        },
        {
          number: "05",
          title: "Technical Documentation",
          description:
            "Coordination and organisation of vessel records, technical documents, maintenance information and relevant operational documentation.",
        },
        {
          number: "06",
          title: "Operational Reporting",
          description:
            "Preparation and coordination of operational information and reports to support management oversight and project communication.",
        },
        {
          number: "07",
          title: "Vessel Maintenance Planning",
          description:
            "Support with maintenance schedules, equipment servicing requirements and follow-up on planned vessel maintenance activities.",
        },
        {
          number: "08",
          title: "Marine Project Coordination",
          description:
            "Coordination of vessel-related requirements and communication between relevant project stakeholders.",
        },
      ]}

      applicationsEyebrow="Who We Support"
      applicationsTitle="Marine & Offshore Operations"
      applicationsDescription="Ship management support for organisations operating vessels and marine assets across commercial, offshore and industrial environments."
      applications={[
        "Oil and Gas Operators",
        "Offshore Support Vessel Operators",
        "Commercial Vessel Owners",
        "Marine Contractors",
        "Offshore Project Operators",
        "Marine Logistics Companies",
      ]}

      relatedTitle="Explore Related Services"
      relatedDescription="Explore other services supporting marine operations, vessel chartering and offshore personnel requirements."
      relatedLinks={[
        {
          title: "Ship Chartering",
          description:
            "Vessel sourcing and chartering for marine and offshore projects.",
          href: "/services/ship-chartering",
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

      finalTitle="Looking for Ship Management Support?"
      finalDescription="Contact Kaotheem Energy Services to discuss your vessel management, maintenance coordination and marine operational requirements."
    />
  );
}
