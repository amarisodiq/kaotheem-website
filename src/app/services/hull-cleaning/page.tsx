import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Marine Hull Cleaning Services in Nigeria",
  description:
    "Kaotheem Energy Services provides marine hull cleaning services, including underwater hull cleaning, marine growth removal, biofouling removal and cleaning of vessel underwater surfaces.",
  alternates: {
    canonical: "/services/hull-cleaning",
  },
  openGraph: {
    title: "Marine Hull Cleaning Services | Kaotheem",
    description:
      "Marine hull cleaning and underwater cleaning services for vessels, offshore support vessels and marine facilities in Nigeria.",
    url: "/services/hull-cleaning",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What is marine hull cleaning?",
    answer:
      "Marine hull cleaning involves removing marine growth, algae, barnacles and other accumulated deposits from a vessel's underwater hull surfaces.",
  },
  {
    question: "Why is regular hull cleaning important?",
    answer:
      "Marine growth and biofouling can increase hull roughness and resistance through water, potentially affecting vessel performance and fuel efficiency. Regular cleaning helps maintain hull condition.",
  },
  {
    question: "What is biofouling removal?",
    answer:
      "Biofouling removal involves removing marine organisms and accumulated biological growth attached to underwater vessel surfaces and other submerged structures.",
  },
  {
    question: "Does hull cleaning include propeller cleaning?",
    answer:
      "Propeller cleaning can be included in the agreed cleaning scope to remove marine growth and deposits from accessible propeller surfaces.",
  },
  {
    question: "Which vessels require hull cleaning?",
    answer:
      "Hull cleaning is relevant to commercial vessels, offshore support vessels, tankers, cargo vessels and other marine vessels operating in environments where marine growth accumulates.",
  },
  {
    question: "How can I request hull cleaning services?",
    answer:
      "Contact Kaotheem Energy Services at info@kaotheem.com with your vessel details, location and cleaning requirements to discuss your project.",
  },
];

export default function HullCleaningPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Marine Services & Maintenance"
      title="Marine Hull"
      highlightedTitle="Cleaning"
      description="Marine hull cleaning services focused on removing biofouling, marine growth and accumulated deposits from vessel underwater surfaces to support hull condition and operational performance."

      heroImage="/images/services/ship-hull-cleaning-pressure-washing.webp"
      heroImageAlt="Hull cleaning operation on a marine vessel"

      introEyebrow="Hull Cleaning"
      introTitle="Maintaining Clean & Efficient Vessel Hulls"
      introParagraphs={[
        "Marine vessels operate in environments where underwater hull surfaces are exposed to algae, barnacles, marine organisms and other forms of biofouling. Over time, these deposits can increase surface roughness and resistance as vessels move through water.",
        "Kaotheem Energy Services provides hull cleaning services to remove accumulated marine growth and deposits from vessel underwater surfaces. Cleaning activities are planned according to vessel condition, operating requirements and the agreed project scope.",
        "Our hull cleaning services support vessel maintenance by addressing biofouling and deposits on underwater surfaces and relevant components. Appropriate cleaning methods are selected with consideration for hull coatings, environmental requirements and vessel-specific conditions.",
      ]}
      introImage="/images/services/underwater-hull-cleaning-marine-inspection.webp"
      introImageAlt="Underwater hull cleaning operation and marine inspection of vessel surfaces"

      capabilitiesEyebrow="Our Capabilities"
      capabilitiesTitle="Marine Hull Cleaning Services"
      capabilitiesDescription="Hull cleaning activities tailored to vessel configuration, underwater surface condition and project requirements."
      capabilities={[
        {
          number: "01",
          title: "Underwater Hull Cleaning",
          description:
            "Removal of marine growth, accumulated deposits and surface fouling from accessible underwater vessel hull areas.",
        },
        {
          number: "02",
          title: "Marine Growth Removal",
          description:
            "Removal of algae, barnacles and other marine organisms attached to vessel hull surfaces.",
        },
        {
          number: "03",
          title: "Biofouling Removal",
          description:
            "Cleaning of underwater surfaces affected by biological growth and accumulated marine deposits.",
        },
        {
          number: "04",
          title: "Propeller Cleaning",
          description:
            "Cleaning of accessible propeller surfaces to remove marine growth and deposits that may affect surface condition.",
        },
        {
          number: "05",
          title: "Underwater Component Cleaning",
          description:
            "Cleaning of agreed accessible underwater vessel components and surfaces as part of marine maintenance activities.",
        },
        {
          number: "06",
          title: "Hull Surface Maintenance",
          description:
            "Cleaning activities designed to support vessel hull maintenance while taking account of the condition of existing protective coatings.",
        },
      ]}

      applicationsEyebrow="Where We Work"
      applicationsTitle="Marine & Offshore Vessels"
      applicationsDescription="Hull cleaning services for vessels and marine assets operating in commercial, offshore and industrial environments."
      applications={[
        "Offshore Support Vessels",
        "Oil and Gas Vessels",
        "Tankers",
        "Cargo Vessels",
        "Commercial Marine Vessels",
        "Marine and Offshore Facilities",
      ]}

      relatedTitle="Explore Related Services"
      relatedDescription="Explore other services supporting vessel inspection, marine maintenance and offshore asset integrity."
      relatedLinks={[
        {
          title: "Hull & Structural Inspection",
          description:
            "Inspection and condition assessment of marine hulls and structures.",
          href: "/services/hull-structural-inspection",
        },
        {
          title: "Rope Access",
          description:
            "Specialised access solutions for industrial inspection and maintenance.",
          href: "/services/rope-access",
        },
        {
          title: "Fabrication / Maintenance & Repair",
          description:
            "Fabrication, maintenance and repair support for industrial and marine facilities.",
          href: "/services/fabrication-maintenance-repair",
        },
      ]}

      faqs={faqs}

      finalTitle="Need Professional Hull Cleaning?"
      finalDescription="Contact Kaotheem Energy Services to discuss your vessel hull cleaning, marine growth removal and underwater maintenance requirements."
    />
  );
}
