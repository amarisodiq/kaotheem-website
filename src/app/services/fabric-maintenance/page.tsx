import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Industrial Fabric Maintenance Services in Nigeria",
  description:
    "Kaotheem Energy Services provides industrial fabric maintenance in Nigeria, including surface preparation, protective coating, corrosion protection, scaffolding and structural maintenance for oil and gas facilities.",
  alternates: {
    canonical: "/services/fabric-maintenance",
  },
  openGraph: {
    title: "Industrial Fabric Maintenance Services in Nigeria",
    description:
      "Explore industrial surface preparation, protective coating, corrosion protection, scaffolding and structural maintenance services by Kaotheem Energy Services.",
    url: "/services/fabric-maintenance",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What is industrial fabric maintenance?",
    answer:
      "Industrial fabric maintenance involves maintaining and protecting structures, equipment and facility surfaces against corrosion, deterioration and environmental exposure. Activities may include surface preparation, protective coating, structural maintenance and access solutions.",
  },
  {
    question: "What fabric maintenance services does Kaotheem provide?",
    answer:
      "Kaotheem provides fabric maintenance services covering surface preparation, protective coating application, corrosion protection, structural maintenance, scaffolding and surface repairs, depending on project requirements.",
  },
  {
    question: "Does Kaotheem provide industrial protective coating?",
    answer:
      "Yes. Kaotheem undertakes protective coating application for suitable industrial surfaces and structures to help protect them against corrosion and environmental deterioration.",
  },
  {
    question: "Why is surface preparation important before coating?",
    answer:
      "Surface preparation helps remove contaminants and unsuitable surface material before coating application. Proper preparation is important for coating adhesion and the performance of the protective coating system.",
  },
  {
    question: "Does Kaotheem provide scaffolding services?",
    answer:
      "Yes. Scaffolding installation is included in our fabric maintenance service scope to provide access for suitable industrial maintenance and coating activities.",
  },
  {
    question: "Which industries require fabric maintenance services?",
    answer:
      "Fabric maintenance is important across oil and gas facilities, offshore platforms, storage tanks, industrial plants, marine structures and pipeline infrastructure.",
  },
  {
    question: "How can I request fabric maintenance services in Nigeria?",
    answer:
      "Contact Kaotheem Energy Services at info@kaotheem.com with your facility details, project location, surface condition and maintenance requirements. Our team can review your enquiry and discuss the scope of work.",
  },
];

export default function FabricMaintenancePage() {
  return (
    <ServiceDetailLayout
      eyebrow="Industrial Fabric Maintenance"
      title="Fabric"
      highlightedTitle="Maintenance"
      description="Industrial fabric maintenance services covering surface preparation, protective coating, corrosion protection, scaffolding and structural maintenance for oil and gas facilities, offshore installations and industrial infrastructure in Nigeria."

      heroImage="/images/services/industrial-pipeline-protective-coating.webp"
      heroImageAlt="Protective coating application on industrial pipeline infrastructure"

      introEyebrow="Fabric Maintenance Services"
      introTitle="Protecting Industrial Structures and Infrastructure"
      introParagraphs={[
        "Industrial structures, pipelines, storage tanks and equipment are regularly exposed to moisture, chemicals, weather and demanding operating conditions. Over time, these conditions can cause corrosion, coating deterioration and structural surface damage.",
        "Kaotheem Energy Services provides industrial fabric maintenance services for oil and gas facilities and other industrial environments in Nigeria. Our service scope includes surface preparation, protective coating application, corrosion protection, scaffolding installation, structural maintenance and surface repairs.",
        "We carry out fabric maintenance activities according to the condition of the asset, project specifications, coating requirements and site conditions. Our objective is to help protect industrial assets, maintain surface condition and support long-term facility performance.",
      ]}
      introImage="/images/services/industrial-protective-coating-application.webp"
      introImageAlt="Industrial surface preparation and protective coating work"

      capabilitiesEyebrow="Our Capabilities"
      capabilitiesTitle="Industrial Fabric Maintenance Solutions"
      capabilitiesDescription="Maintenance and protective treatment activities designed to help preserve industrial surfaces, structures and infrastructure."
      capabilities={[
        {
          number: "01",
          title: "Surface Preparation",
          description:
            "Preparation of industrial surfaces before protective coating application, including appropriate cleaning and removal of contaminants and deteriorated coating materials.",
        },
        {
          number: "02",
          title: "Protective Coating Application",
          description:
            "Application of suitable protective coating systems to industrial surfaces and structures to help protect against corrosion and environmental exposure.",
        },
        {
          number: "03",
          title: "Corrosion Protection",
          description:
            "Corrosion protection activities for exposed industrial structures, pipelines, equipment and components to help manage surface deterioration.",
        },
        {
          number: "04",
          title: "Structural Maintenance",
          description:
            "Maintenance of industrial structures and facility components to address surface deterioration, damage and identified maintenance requirements.",
        },
        {
          number: "05",
          title: "Scaffolding and Access Solutions",
          description:
            "Scaffolding installation and access arrangements for suitable industrial maintenance, inspection and coating activities.",
        },
        {
          number: "06",
          title: "Industrial Surface Repairs",
          description:
            "Repair and maintenance of damaged or deteriorated industrial surfaces as part of wider facility and asset maintenance activities.",
        },
      ]}

      applicationsEyebrow="Industries We Serve"
      applicationsTitle="Fabric Maintenance Across Industrial Environments"
      applicationsDescription="Our fabric maintenance services address the surface protection and maintenance requirements of different industrial assets and operating environments."
      applications={[
        "Offshore Platforms",
        "Oil and Gas Facilities",
        "Industrial Storage Tanks",
        "Processing and Manufacturing Plants",
        "Marine and Offshore Structures",
        "Pipelines and Industrial Infrastructure",
      ]}

      relatedTitle="Explore Related Services"
      relatedDescription="Discover other Kaotheem services that complement industrial fabric maintenance and asset protection."
      relatedLinks={[
        {
          title: "Mechanical Services",
          description:
            "Mechanical equipment and maintenance services for industrial operations.",
          href: "/services/mechanical",
        },
        {
          title: "Rope Access Services",
          description:
            "Specialized access solutions for elevated and difficult-to-reach work locations.",
          href: "/services/rope-access",
        },
        {
          title: "Asset Integrity & Inspection",
          description:
            "Inspection and asset integrity services for industrial equipment and structures.",
          href: "/services/asset-integrity",
        },
      ]}

      faqs={faqs}

      finalTitle="Need Industrial Fabric Maintenance Services?"
      finalDescription="Contact Kaotheem Energy Services to discuss your surface preparation, protective coating, corrosion protection or structural maintenance requirements. Email info@kaotheem.com to discuss your project."
    />
  );
}
