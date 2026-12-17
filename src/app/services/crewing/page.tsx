import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Crewing Services in Nigeria",
  description:
    "Kaotheem Energy Services provides crewing and personnel supply services for marine, offshore, oil and gas and industrial operations in Nigeria.",
  alternates: {
    canonical: "/services/crewing-services",
  },
  openGraph: {
    title: "Crewing Services | Kaotheem Energy Services",
    description:
      "Marine and offshore crewing services and personnel supply for oil and gas and industrial operations in Nigeria.",
    url: "/services/crewing-services",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What are crewing services?",
    answer:
      "Crewing services involve sourcing and supplying qualified personnel to support marine, offshore and industrial operations according to client requirements.",
  },
  {
    question: "What types of personnel can be supplied?",
    answer:
      "Personnel requirements may include marine crew, offshore personnel, technical staff and other operational professionals, depending on the project scope and required qualifications.",
  },
  {
    question: "Does Kaotheem provide offshore personnel?",
    answer:
      "Kaotheem provides personnel supply services for offshore and industrial project requirements, subject to client specifications and personnel availability.",
  },
  {
    question: "How are personnel requirements determined?",
    answer:
      "Personnel requirements are determined by considering the project scope, job responsibilities, experience, technical qualifications and relevant client requirements.",
  },
  {
    question: "Can clients request personnel for specific projects?",
    answer:
      "Yes. Clients can submit their personnel requirements, including job descriptions, experience levels, qualifications and project duration, for review.",
  },
  {
    question: "How can I request crewing services?",
    answer:
      "Contact Kaotheem Energy Services at info@kaotheem.com with your personnel requirements, project location and expected mobilisation date.",
  },
];

export default function CrewingServicesPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Marine & Offshore Personnel"
      title="Crewing"
      highlightedTitle="Services"
      description="Marine, offshore and industrial personnel supply services to support operational requirements, project activities and workforce needs across the oil and gas and marine sectors."

      heroImage="/images/services/kaotheem-offshore-crew-briefing.webp"
      heroImageAlt="Technical professionals supporting industrial operations"

      introEyebrow="Crewing Services"
      introTitle="Providing Personnel for Marine & Offshore Operations"
      introParagraphs={[
        "Marine and offshore operations depend on competent personnel with the appropriate experience, technical knowledge and qualifications to perform their assigned responsibilities. Having suitable personnel is essential to supporting operational activities and project requirements.",
        "Kaotheem Energy Services provides crewing and personnel supply services for marine, offshore, oil and gas and industrial operations. We work with client requirements to identify personnel with relevant experience, qualifications and competencies for specific roles.",
        "Our approach considers job requirements, personnel suitability, supporting documentation and project mobilisation needs. Personnel selection and deployment are guided by the requirements of each assignment.",
      ]}
      introImage="/images/services/kaotheem-offshore-crew-coordination.webp"
      introImageAlt="Offshore crew coordination and personnel mobilisation for marine operations"

      capabilitiesEyebrow="Our Capabilities"
      capabilitiesTitle="Crewing & Personnel Supply"
      capabilitiesDescription="Personnel sourcing and workforce support tailored to marine, offshore and industrial project requirements."
      capabilities={[
        {
          number: "01",
          title: "Marine Crew Supply",
          description:
            "Sourcing and supply of marine personnel for vessel operations and other marine-related project requirements.",
        },
        {
          number: "02",
          title: "Offshore Personnel Supply",
          description:
            "Provision of personnel for offshore operations and project assignments based on client specifications.",
        },
        {
          number: "03",
          title: "Technical Personnel",
          description:
            "Sourcing of technical personnel to support engineering, inspection, maintenance and industrial activities.",
        },
        {
          number: "04",
          title: "NDT & Inspection Personnel",
          description:
            "Personnel sourcing for non-destructive testing, inspection and quality control assignments according to required qualifications and experience.",
        },
        {
          number: "05",
          title: "Personnel Documentation",
          description:
            "Coordination of relevant personnel profiles, qualifications, competency records and supporting documents required for client review.",
        },
        {
          number: "06",
          title: "Personnel Mobilisation",
          description:
            "Coordination of personnel availability and mobilisation requirements in line with project schedules and client procedures.",
        },
      ]}

      applicationsEyebrow="Who We Support"
      applicationsTitle="Marine, Offshore & Industrial Operations"
      applicationsDescription="Crewing and personnel supply services for organisations requiring qualified personnel across marine and industrial environments."
      applications={[
        "Oil and Gas Operators",
        "Offshore Contractors",
        "Marine Operators",
        "Vessel Owners",
        "Inspection Companies",
        "Industrial Contractors",
      ]}

      relatedTitle="Explore Related Services"
      relatedDescription="Explore other services supporting industrial workforce requirements and project operations."
      relatedLinks={[
        {
          title: "Manpower Supply",
          description:
            "Personnel supply for industrial and engineering projects.",
          href: "/services/manpower-supply",
        },
        {
          title: "Training & Consultancy",
          description: "NDT training support and technical consultancy.",
          href: "/services/training-consultancy",
        },
        {
          title: "Ship Management",
          description: "Management support for marine and vessel operations.",
          href: "/services/ship-management",
        },
      ]}

      faqs={faqs}

      finalTitle="Looking for Qualified Marine or Offshore Personnel?"
      finalDescription="Contact Kaotheem Energy Services with your crewing requirements, personnel specifications and project details."
    />
  );
}
