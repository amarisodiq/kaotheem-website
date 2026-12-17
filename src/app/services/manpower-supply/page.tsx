import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Manpower Supply Services in Nigeria",
  description:
    "Kaotheem Energy Services provides manpower supply solutions for oil and gas, marine, offshore, and industrial projects across Nigeria.",
  openGraph: {
    title: "Manpower Supply Services in Nigeria",
    description:
      "Reliable manpower supply solutions for oil and gas, marine, offshore, and industrial operations.",
    images: ["/images/engineering-team.jpeg"],
  },
};

const faqs = [
  {
    question: "What types of personnel does Kaotheem supply?",
    answer:
      "Kaotheem provides manpower solutions for industrial, oil and gas, marine, and offshore operations. Personnel requirements are assessed based on the role, project scope, and required qualifications.",
  },
  {
    question: "Can Kaotheem provide technical and skilled personnel?",
    answer:
      "Yes. Manpower requirements can include technical and skilled personnel for inspection, engineering, maintenance, marine, and other industrial activities, subject to availability and suitability.",
  },
  {
    question: "Does Kaotheem verify personnel qualifications?",
    answer:
      "Personnel documentation and relevant qualifications can be reviewed as part of the mobilisation and selection process, based on the client's requirements.",
  },
  {
    question: "Can companies request manpower for specific projects?",
    answer:
      "Yes. Clients can contact Kaotheem with their project scope, required positions, number of personnel, and expected mobilisation date for review.",
  },
  {
    question: "How can I request manpower services?",
    answer:
      "You can contact our team by email at info@kaotheem.com or by phone to discuss your manpower requirements.",
  },
];

export default function ManpowerSupplyPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Our Services"
      title="Manpower"
      highlightedTitle="Supply"
      description="Providing skilled and qualified personnel to support oil and gas, marine, offshore, and industrial operations. We work with clients to understand their workforce requirements and identify suitable personnel for their projects."

      heroImage="/images/services/industrial-manpower-supply-team.webp"
      heroImageAlt="Industrial manpower supply team for offshore and marine operations"

      introEyebrow="Manpower Solutions"
      introTitle="The Right People for Your Operations"
      introParagraphs={[
        "Having the right personnel is essential to the successful delivery of industrial and offshore projects. Kaotheem Energy Services provides manpower supply solutions to help clients meet their operational and project workforce requirements.",
        "We support workforce requirements across technical, engineering, inspection, maintenance, marine, and other industrial activities. Our approach considers the required skills, experience, qualifications, and project scope.",
        "Whether you require personnel for a specific project or ongoing operational activities, our team can discuss your requirements and work towards identifying suitable manpower.",
      ]}
      introImage="/images/services/industrial-manpower-personnel-supply.webp"
      introImageAlt="Industrial personnel working on offshore and marine operations"

      capabilitiesEyebrow="What We Provide"
      capabilitiesTitle="Our Manpower Supply Services"
      capabilitiesDescription="Manpower solutions based on your operational needs, project requirements, and required personnel qualifications."
      capabilities={[
        {
          number: "01",
          title: "Technical Personnel",
          description:
            "Supply of technical personnel for industrial, engineering, and operational activities.",
        },
        {
          number: "02",
          title: "Engineering Personnel",
          description:
            "Manpower solutions for engineering projects and related technical assignments.",
        },
        {
          number: "03",
          title: "NDT and Inspection Personnel",
          description:
            "Personnel for non-destructive testing, inspection, and quality-related activities, subject to required qualifications.",
        },
        {
          number: "04",
          title: "Maintenance Personnel",
          description:
            "Workforce solutions for industrial maintenance, repair, and facility support activities.",
        },
        {
          number: "05",
          title: "Marine and Offshore Personnel",
          description:
            "Manpower requirements for marine and offshore operations, based on project needs and personnel suitability.",
        },
        {
          number: "06",
          title: "Personnel Documentation",
          description:
            "Review and coordination of relevant personnel profiles, qualifications, and supporting documents for mobilisation.",
        },
      ]}

      applicationsEyebrow="Industries We Serve"
      applicationsTitle="Supporting Different Industries"
      applicationsDescription="Our manpower supply solutions are intended to support workforce requirements across a range of industrial and operational environments."
      applications={[
        "Oil and Gas",
        "Marine Operations",
        "Offshore Projects",
        "Industrial Facilities",
        "Engineering and Construction",
        "Inspection and Maintenance",
      ]}

      relatedTitle="Related Services"
      relatedDescription="Explore other Kaotheem services that complement our manpower solutions."
      relatedLinks={[
        {
          title: "Crewing Services",
          description:
            "Personnel solutions for marine, offshore, and vessel operations.",
          href: "/services/crewing-services",
        },
        {
          title: "Training & Consultancy",
          description:
            "Technical training and consultancy for industrial and NDT activities.",
          href: "/services/training-consultancy",
        },
        {
          title: "Ship Management",
          description: "Support for vessel management and marine operations.",
          href: "/services/ship-management",
        },
      ]}

      faqs={faqs}

      finalTitle="Looking for Qualified Personnel?"
      finalDescription="Contact Kaotheem Energy Services to discuss your manpower requirements and project needs."
    />
  );
}
