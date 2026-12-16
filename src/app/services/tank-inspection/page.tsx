import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Storage Tank Inspection Services in Nigeria",
  description:
    "Kaotheem Energy Services provides industrial storage tank inspection support, including visual inspection, ultrasonic thickness testing, corrosion assessment, weld inspection and structural condition assessment in Nigeria.",
  alternates: {
    canonical: "/services/tank-inspection",
  },
  openGraph: {
    title: "Storage Tank Inspection Services | Kaotheem",
    description:
      "Industrial tank inspection and NDT support covering corrosion assessment, thickness measurement, weld examination and structural condition assessment.",
    url: "/services/tank-inspection",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What is storage tank inspection?",
    answer:
      "Storage tank inspection involves examining tank components and structures to assess their physical condition, identify defects, detect corrosion and evaluate maintenance requirements.",
  },
  {
    question: "What inspection methods are used for storage tanks?",
    answer:
      "Depending on the inspection scope, methods may include Visual Testing (VT), Ultrasonic Testing (UT), Magnetic Particle Testing (MT), Liquid Penetrant Testing (PT) and other applicable NDT techniques.",
  },
  {
    question: "Does tank inspection include ultrasonic thickness measurement?",
    answer:
      "Yes. Ultrasonic thickness measurement can be included to assess remaining material thickness and identify areas of possible metal loss, subject to the agreed inspection scope.",
  },
  {
    question: "Which parts of a storage tank can be inspected?",
    answer:
      "Inspection may cover tank floors, shells, roofs, welds, structural components, nozzles and other accessible areas, depending on the tank design and inspection requirements.",
  },
  {
    question: "Why is regular tank inspection important?",
    answer:
      "Regular inspection helps identify corrosion, material deterioration, structural defects and other conditions that may affect tank integrity and operational reliability.",
  },
  {
    question: "How can I request a tank inspection?",
    answer:
      "Contact Kaotheem Energy Services at info@kaotheem.com with your facility location, tank details and inspection requirements to discuss your project.",
  },
];

export default function TankInspectionPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Industrial Inspection & Asset Integrity"
      title="Storage Tank"
      highlightedTitle="Inspection"
      description="Industrial storage tank inspection and NDT support to assess structural condition, identify corrosion, evaluate material thickness and support asset integrity management."

      heroImage="/images/services/rope-access-tank-inspection.webp"
      heroImageAlt="Industrial inspection activity"

      introEyebrow="Tank Inspection"
      introTitle="Maintaining Storage Tank Integrity"
      introParagraphs={[
        "Industrial storage tanks are important assets used across oil and gas, petrochemical, manufacturing and other industrial facilities. Their continued operation depends on appropriate inspection, condition monitoring and maintenance.",
        "Kaotheem Energy Services provides storage tank inspection support to help identify corrosion, material deterioration, weld defects and other conditions that may affect tank integrity. Inspection activities are selected according to the tank configuration, operating environment and project requirements.",
        "Our inspection approach may include visual examination, non-destructive testing, ultrasonic thickness measurement and structural condition assessment. Findings can be documented to support maintenance planning and asset integrity decisions.",
      ]}
      introImage="/images/services/ultrasonic-tank-inspection.webp"
      introImageAlt="Industrial facility inspection activity"

      capabilitiesEyebrow="Our Capabilities"
      capabilitiesTitle="Storage Tank Inspection Services"
      capabilitiesDescription="Inspection and NDT activities tailored to storage tank condition, configuration and project requirements."
      capabilities={[
        {
          number: "01",
          title: "Visual Tank Inspection",
          description:
            "Visual examination of accessible tank components to identify visible corrosion, deformation, coating deterioration, damage and other surface conditions.",
        },
        {
          number: "02",
          title: "Ultrasonic Thickness Measurement",
          description:
            "Ultrasonic thickness measurement of selected tank components to assess material thickness and identify areas of possible metal loss.",
        },
        {
          number: "03",
          title: "Corrosion Assessment",
          description:
            "Assessment and documentation of visible corrosion and material deterioration affecting tank shells, roofs, floors and associated components.",
        },
        {
          number: "04",
          title: "Weld Inspection",
          description:
            "Inspection of accessible tank welds using applicable visual examination and non-destructive testing methods, based on project requirements.",
        },
        {
          number: "05",
          title: "Tank Structural Assessment",
          description:
            "Condition assessment of accessible tank structures, including shells, roofs, supporting components, connections and associated features.",
        },
        {
          number: "06",
          title: "Tank Floor & Shell Inspection",
          description:
            "Inspection support for tank floor and shell components to identify corrosion, deterioration and other conditions requiring further assessment.",
        },
        {
          number: "07",
          title: "Roof Inspection",
          description:
            "Examination of accessible fixed or floating roof components for visible deterioration, corrosion, damage and structural concerns.",
        },
        {
          number: "08",
          title: "NDT Inspection Support",
          description:
            "Application of relevant non-destructive testing methods to evaluate tank materials, welds and components without damaging the inspected areas.",
        },
        {
          number: "09",
          title: "Inspection Reporting",
          description:
            "Documentation of inspection observations, measurements, identified defects and findings to support maintenance and integrity management.",
        },
      ]}

      applicationsEyebrow="Where We Work"
      applicationsTitle="Storage Tank & Industrial Facilities"
      applicationsDescription="Tank inspection support for facilities that depend on the safe and reliable storage of industrial products and materials."
      applications={[
        "Oil and Gas Facilities",
        "Petrochemical Plants",
        "Refineries",
        "Tank Farms",
        "Industrial Storage Facilities",
        "Manufacturing Plants",
      ]}

      relatedTitle="Explore Related Services"
      relatedDescription="Explore other inspection and maintenance services that support industrial asset integrity."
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

      finalTitle="Planning a Storage Tank Inspection?"
      finalDescription="Contact Kaotheem Energy Services to discuss your tank inspection, corrosion assessment, NDT and asset integrity requirements."
    />
  );
}
