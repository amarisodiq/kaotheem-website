import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Helideck Inspection Services in Nigeria",
  description:
    "Kaotheem Energy Services provides helideck inspection support covering structural condition assessments, landing area inspections, safety net assessments and offshore helideck maintenance requirements.",
  alternates: {
    canonical: "/services/helideck-inspection",
  },
  openGraph: {
    title: "Helideck Inspection Services | Kaotheem",
    description:
      "Helideck inspection and structural assessment support for offshore platforms, marine facilities and oil and gas installations in Nigeria.",
    url: "/services/helideck-inspection",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What is helideck inspection?",
    answer:
      "Helideck inspection involves examining offshore helicopter landing facilities to assess their structural condition, landing area and associated safety features. Inspections help identify defects, deterioration and maintenance requirements.",
  },
  {
    question: "Why is regular helideck inspection important?",
    answer:
      "Regular inspection helps identify structural deterioration, corrosion, damaged components and other conditions that may affect the safety and serviceability of offshore helideck facilities.",
  },
  {
    question: "What does a helideck inspection cover?",
    answer:
      "The inspection scope may include visual examination of structural components, landing area surfaces, safety nets, supporting structures, visible corrosion and other relevant helideck features, depending on the project requirements.",
  },
  {
    question: "Does helideck inspection include safety net assessment?",
    answer:
      "Safety net condition can form part of the inspection scope. The assessment may consider visible damage, deterioration, attachment points and general condition.",
  },
  {
    question: "Where does Kaotheem provide helideck inspection support?",
    answer:
      "Helideck inspection support is relevant to offshore platforms, floating production facilities, marine installations and other offshore facilities equipped with helicopter landing areas.",
  },
  {
    question: "How can I request a helideck inspection?",
    answer:
      "Contact Kaotheem Energy Services at info@kaotheem.com with your facility location, inspection requirements and project details to discuss your enquiry.",
  },
];

export default function HelideckInspectionPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Offshore Inspection & Asset Integrity"
      title="Helideck"
      highlightedTitle="Inspection"
      description="Inspection and condition assessment support for offshore helidecks, focusing on structural condition, landing area surfaces, safety features and maintenance requirements."

      heroImage="/images/services/helideck-structural-assessment.webp"
      heroImageAlt="Offshore helideck structural inspection and assessment"

      introEyebrow="Helideck Inspection"
      introTitle="Supporting Offshore Helideck Safety & Integrity"
      introParagraphs={[
        "Helidecks are essential facilities on offshore platforms, floating production units and other marine installations. Their structural condition and associated safety features require appropriate inspection and maintenance to support continued operational use.",
        "Kaotheem Energy Services provides helideck inspection support focused on assessing visible structural conditions, landing area surfaces, safety net arrangements and associated components. Inspection activities help identify deterioration, defects and maintenance requirements within the agreed project scope.",
        "Our approach considers the condition of the facility, inspection requirements and applicable project specifications. Findings can be documented to support maintenance planning and asset integrity management.",
      ]}
      introImage="/images/services/helideck-safety-net-2.webp"
      introImageAlt="Safety net arrangement around an offshore helideck"

      capabilitiesEyebrow="Our Capabilities"
      capabilitiesTitle="Helideck Inspection & Assessment"
      capabilitiesDescription="Inspection activities can be tailored to the condition, configuration and requirements of individual offshore helideck facilities."
      capabilities={[
        {
          number: "01",
          title: "Structural Condition Assessment",
          description:
            "Visual assessment of accessible helideck structural components, supporting members, connections and visible signs of deterioration.",
        },
        {
          number: "02",
          title: "Landing Area Inspection",
          description:
            "Examination of the helideck landing surface for visible damage, deterioration, surface defects and general physical condition.",
        },
        {
          number: "03",
          title: "Safety Net Inspection",
          description:
            "Assessment of visible safety net condition, including damage, deterioration, attachment points and supporting arrangements.",
        },
        {
          number: "04",
          title: "Corrosion Assessment",
          description:
            "Identification and documentation of visible corrosion, coating deterioration and other signs of material degradation on accessible components.",
        },
        {
          number: "05",
          title: "Helideck Component Inspection",
          description:
            "Visual examination of accessible helideck components and associated structural features based on the agreed inspection scope.",
        },
        {
          number: "06",
          title: "Inspection Reporting",
          description:
            "Documentation of inspection observations, identified defects and condition-related findings to support maintenance planning.",
        },
      ]}

      applicationsEyebrow="Where We Work"
      applicationsTitle="Offshore & Marine Facilities"
      applicationsDescription="Helideck inspection support for offshore installations and marine facilities where helicopter landing areas form part of operational infrastructure."
      applications={[
        "Offshore Oil and Gas Platforms",
        "Floating Production Facilities",
        "FPSO and FSO Vessels",
        "Offshore Support Facilities",
        "Marine Installations",
        "Industrial Offshore Structures",
      ]}

      relatedTitle="Explore Related Services"
      relatedDescription="Explore other inspection and maintenance services that support offshore asset integrity."
      relatedLinks={[
        {
          title: "Asset Integrity",
          description:
            "Inspection and condition assessment support for industrial assets.",
          href: "/services/asset-integrity",
        },
        {
          title: "Rope Access",
          description:
            "Access solutions for inspection and maintenance at height.",
          href: "/services/rope-access",
        },
        {
          title: "Conventional NDT",
          description:
            "Non-destructive testing methods for industrial inspection.",
          href: "/services/conventional-ndt",
        },
      ]}

      faqs={faqs}

      finalTitle="Need a Helideck Inspection?"
      finalDescription="Contact Kaotheem Energy Services to discuss your offshore helideck inspection, structural assessment and maintenance requirements."
    />
  );
}
