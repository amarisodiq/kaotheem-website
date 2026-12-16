import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Hull & Structural Inspection Services in Nigeria",
  description:
    "Kaotheem Energy Services provides marine hull and structural inspection services, including ultrasonic thickness measurement, corrosion assessment, weld inspection and NDT for offshore and marine structures in Nigeria.",
  alternates: {
    canonical: "/services/hull-structural-inspection",
  },
  openGraph: {
    title: "Hull & Structural Inspection Services | Kaotheem",
    description:
      "Marine hull inspection, offshore structural assessment, corrosion monitoring and non-destructive testing services in Nigeria.",
    url: "/services/hull-structural-inspection",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What is hull inspection?",
    answer:
      "Hull inspection involves examining the condition of a vessel's hull and associated structural components to identify corrosion, deterioration, damage and other defects that may affect structural integrity.",
  },
  {
    question: "What does a structural inspection cover?",
    answer:
      "Structural inspection may cover accessible structural members, decks, bulkheads, stiffeners, welds, connections and other components, depending on the vessel or facility and the agreed inspection scope.",
  },
  {
    question: "Does hull inspection include ultrasonic thickness measurement?",
    answer:
      "Yes. Ultrasonic thickness measurement can be used to assess the remaining thickness of selected hull plates and structural components and identify areas of possible metal loss.",
  },
  {
    question: "Which NDT methods are used for hull and structural inspection?",
    answer:
      "Depending on the inspection requirements, methods may include Visual Testing (VT), Ultrasonic Testing (UT), Magnetic Particle Testing (MT), Liquid Penetrant Testing (PT) and other suitable NDT techniques.",
  },
  {
    question: "Why is regular hull and structural inspection important?",
    answer:
      "Regular inspection helps identify corrosion, material loss, cracking, deformation and other structural conditions that may affect the integrity and serviceability of marine and offshore assets.",
  },
  {
    question: "How can I request a hull or structural inspection?",
    answer:
      "Contact Kaotheem Energy Services at info@kaotheem.com with your vessel or facility details, location and inspection requirements to discuss your project.",
  },
];

export default function HullStructuralInspectionPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Marine Inspection & Asset Integrity"
      title="Hull & Structural"
      highlightedTitle="Inspection"
      description="Marine hull and structural inspection services to assess material condition, identify corrosion and structural defects, and support the integrity of vessels and offshore installations."

      heroImage="/images/offshore-platform.jpeg"
      heroImageAlt="Offshore marine platform and structural facilities"

      introEyebrow="Hull & Structural Inspection"
      introTitle="Maintaining Marine & Offshore Structural Integrity"
      introParagraphs={[
        "Marine vessels and offshore structures operate in demanding environments where exposure to seawater, weather conditions, operational loads and corrosion can affect structural components over time. Regular inspection helps identify deterioration and supports effective asset integrity management.",
        "Kaotheem Energy Services provides hull and structural inspection services for marine and offshore facilities. Our inspection activities focus on assessing the condition of accessible structural components, identifying visible defects and evaluating material thickness using applicable inspection techniques.",
        "Our inspection scope can include hull plates, decks, bulkheads, stiffeners, welds, supporting structures and other relevant components. Inspection findings are documented to help clients understand asset condition and plan appropriate maintenance activities.",
      ]}
      introImage="/images/ndt-field-inspection.jpeg"
      introImageAlt="Industrial inspection and material condition assessment"

      capabilitiesEyebrow="Our Capabilities"
      capabilitiesTitle="Hull & Structural Inspection Services"
      capabilitiesDescription="Inspection and NDT activities designed to assess the condition of marine vessels, offshore structures and associated components."
      capabilities={[
        {
          number: "01",
          title: "Marine Hull Inspection",
          description:
            "Inspection of accessible hull structures and plating to identify visible corrosion, deterioration, physical damage and other structural concerns.",
        },
        {
          number: "02",
          title: "Ultrasonic Thickness Measurement",
          description:
            "Ultrasonic thickness measurement of selected hull plates and structural components to assess remaining material thickness and identify possible metal loss.",
        },
        {
          number: "03",
          title: "Structural Condition Assessment",
          description:
            "Assessment of accessible decks, bulkheads, stiffeners, supporting members, connections and other structural components.",
        },
        {
          number: "04",
          title: "Corrosion Inspection",
          description:
            "Identification and documentation of corrosion, coating deterioration and material degradation affecting marine and offshore structures.",
        },
        {
          number: "05",
          title: "Weld Inspection",
          description:
            "Examination of accessible structural welds using applicable visual inspection and non-destructive testing methods.",
        },
        {
          number: "06",
          title: "Non-Destructive Testing",
          description:
            "Application of suitable NDT methods to examine structural materials and welded components without damaging the inspected areas.",
        },
        {
          number: "07",
          title: "Offshore Structural Inspection",
          description:
            "Inspection of accessible structural components on offshore platforms, marine installations and associated industrial facilities.",
        },
        {
          number: "08",
          title: "Inspection Reporting",
          description:
            "Documentation of inspection observations, thickness measurements, identified defects and condition-related findings to support maintenance planning.",
        },
      ]}

      applicationsEyebrow="Where We Work"
      applicationsTitle="Marine & Offshore Environments"
      applicationsDescription="Hull and structural inspection services for marine vessels and offshore installations operating in demanding environments."
      applications={[
        "Offshore Oil and Gas Platforms",
        "Floating Production Storage Vessels",
        "FPSO and FSO Vessels",
        "Marine Vessels",
        "Offshore Support Vessels",
        "Marine and Industrial Structures",
      ]}

      relatedTitle="Explore Related Services"
      relatedDescription="Explore other services that support marine inspection, offshore maintenance and asset integrity."
      relatedLinks={[
        {
          title: "Conventional NDT",
          description:
            "Conventional non-destructive testing and inspection methods.",
          href: "/services/conventional-ndt",
        },
        {
          title: "Advanced NDT",
          description:
            "Advanced inspection technologies and specialised testing methods.",
          href: "/services/advanced-ndt",
        },
        {
          title: "Asset Integrity",
          description:
            "Inspection and condition assessment support for industrial assets.",
          href: "/services/asset-integrity",
        },
      ]}

      faqs={faqs}

      finalTitle="Need a Hull or Structural Inspection?"
      finalDescription="Contact Kaotheem Energy Services to discuss your marine hull inspection, structural assessment, ultrasonic thickness measurement and NDT requirements."
    />
  );
}
