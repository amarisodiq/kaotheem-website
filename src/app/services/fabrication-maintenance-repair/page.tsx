
import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Industrial Fabrication, Maintenance & Repair Services in Nigeria",
  description:
    "Kaotheem Energy Services provides industrial fabrication, structural steel fabrication, pipe fabrication, welding, equipment repairs and maintenance services in Nigeria.",
  alternates: {
    canonical: "/services/fabrication/maintenance-repair",
  },
  openGraph: {
    title: "Industrial Fabrication, Maintenance & Repair Services in Nigeria",
    description:
      "Explore industrial fabrication, steel structures, pipe fabrication, welding, equipment maintenance and repair services by Kaotheem Energy Services in Nigeria.",
    url: "/services/fabrication/maintenance-repair",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What fabrication services does Kaotheem Energy Services provide?",
    answer:
      "Kaotheem provides industrial fabrication services covering structural steel fabrication, pipe fabrication, welding, metalwork, equipment component fabrication and fabrication-related installation and modification works.",
  },
  {
    question: "Does Kaotheem provide structural steel fabrication?",
    answer:
      "Yes. Our structural fabrication services include the fabrication and assembly of steel structures, supports, frames, platforms and other components for industrial applications.",
  },
  {
    question: "Does Kaotheem undertake pipe fabrication?",
    answer:
      "Yes. Pipe fabrication services include pipe cutting, preparation, fitting, welding and assembly according to project specifications and applicable requirements.",
  },
  {
    question: "What welding and metal fabrication services are available?",
    answer:
      "Our fabrication activities include welding, metal cutting, fitting, fabrication and assembly of industrial metal components, based on project scope and technical requirements.",
  },
  {
    question: "Does Kaotheem provide equipment maintenance and repairs?",
    answer:
      "Yes. Kaotheem provides preventive maintenance, corrective maintenance, equipment repairs and general industrial maintenance to support equipment condition and facility operations.",
  },
  {
    question: "Does Kaotheem support industrial shutdown projects?",
    answer:
      "Kaotheem undertakes fabrication, repair and maintenance activities for planned industrial shutdowns and turnaround projects, subject to project requirements and agreed scope of work.",
  },
  {
    question: "Which industries does Kaotheem serve?",
    answer:
      "Our fabrication and maintenance services support oil and gas facilities, offshore installations, marine operations, petrochemical facilities, manufacturing plants and other industrial environments.",
  },
  {
    question: "How can I request fabrication or maintenance services?",
    answer:
      "Contact Kaotheem Energy Services at info@kaotheem.com with your project drawings, specifications, equipment details, location and scope of work. Our team can review your requirements and discuss the next steps.",
  },
];

export default function FabricationMaintenanceRepairPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Fabrication & Industrial Services"
      title="Fabrication, Maintenance"
      highlightedTitle="& Repair"
      description="Industrial fabrication, welding, equipment maintenance and repair services for oil and gas facilities, offshore installations, marine operations and industrial environments in Nigeria. Kaotheem Energy Services delivers practical fabrication and maintenance solutions for structural components, piping systems, industrial equipment and facility infrastructure."

      heroImage="/images/services/industrial-steel-grinding-fabrication-kaotheem.webp"
      heroImageAlt="Kaotheem Energy Services worker grinding and finishing structural steel in an industrial fabrication workshop."

      introEyebrow="Industrial Fabrication & Maintenance"
      introTitle="Fabrication and Maintenance Solutions for Industrial Operations"
      introParagraphs={[
        "Industrial fabrication plays an important role in the construction, modification, installation and maintenance of equipment and infrastructure. From structural steel components and industrial piping to welding and metalwork, properly executed fabrication supports the development and continued operation of industrial facilities.",
        "Kaotheem Energy Services provides fabrication, maintenance and repair services for oil and gas, marine, offshore and other industrial operations in Nigeria. Our work covers structural steel fabrication, pipe fabrication, welding, metal fabrication, equipment component fabrication, installation and modification works.",
        "Beyond fabrication, we undertake preventive maintenance, corrective maintenance, industrial equipment repairs and shutdown maintenance activities. Our approach considers project drawings, technical specifications, site conditions and operational requirements to deliver work suited to each assignment.",
        "Whether supporting new installations, facility modifications, equipment repairs or ongoing maintenance requirements, our objective is to provide dependable industrial services that support operational efficiency, equipment condition and facility performance.",
      ]}
      introImage="/images/services/industrial-steel-fabrication-welding-kaotheem.webp"
      introImageAlt="Industrial welder joining structural steel beams during metal fabrication work."

      capabilitiesEyebrow="Our Fabrication Capabilities"
      capabilitiesTitle="Industrial Fabrication, Welding and Metalwork"
      capabilitiesDescription="We provide fabrication and metalwork solutions for industrial structures, piping systems, equipment components and facility infrastructure."
      capabilities={[
        {
          number: "01",
          title: "Structural Steel Fabrication",
          description:
            "Fabrication and assembly of steel structures, support frames, platforms, brackets and other structural components for industrial facilities and infrastructure.",
        },
        {
          number: "02",
          title: "Pipe Fabrication",
          description:
            "Pipe cutting, preparation, fitting, welding and assembly of piping components and spools according to project drawings and technical specifications.",
        },
        {
          number: "03",
          title: "Welding & Metal Fabrication",
          description:
            "Welding, metal cutting, fitting and fabrication of industrial metal components and assemblies for equipment, structures and facility applications.",
        },
        {
          number: "04",
          title: "Equipment Fabrication",
          description:
            "Fabrication, modification and assembly of industrial equipment components and associated metal structures based on project requirements.",
        },
        {
          number: "05",
          title: "Installation & Modification",
          description:
            "Installation, replacement and modification of fabricated steel components, piping assemblies and equipment-related structures.",
        },
        {
          number: "06",
          title: "Industrial Metalwork",
          description:
            "Fabrication and assembly of metal supports, frames, brackets, access components and other items required for industrial operations.",
        },
      ]}

      applicationsEyebrow="Maintenance & Repair"
      applicationsTitle="Keeping Industrial Equipment and Facilities Operational"
      applicationsDescription="Our maintenance services address equipment condition, repair requirements and planned facility maintenance activities."
      applications={[
        "Preventive Maintenance",
        "Corrective Maintenance",
        "Industrial Equipment Repairs",
        "Equipment Condition Inspection",
        "Shutdown & Turnaround Maintenance",
        "General Facility Maintenance",
      ]}

      relatedTitle="Explore Related Services"
      relatedDescription="Discover other Kaotheem services that support industrial construction, inspection, maintenance and asset reliability."
      relatedLinks={[
        {
          title: "Mechanical Services",
          description:
            "Mechanical services for industrial machinery, equipment and associated systems.",
          href: "/services/mechanical",
        },
        {
          title: "Asset Integrity & Inspection",
          description:
            "Inspection and asset integrity services for industrial equipment and structures.",
          href: "/services/asset-integrity",
        },
        {
          title: "Fabric Maintenance",
          description:
            "Industrial surface preparation, protective coating and facility fabric maintenance.",
          href: "/services/fabric-maintenance",
        },
        {
          title: "Civil & Construction",
          description:
            "Civil and construction services for industrial facilities and infrastructure.",
          href: "/services/civil-construction",
        },
      ]}

      faqs={faqs}

      finalTitle="Need Industrial Fabrication or Maintenance Support?"
      finalDescription="Discuss your structural fabrication, pipe fabrication, welding, equipment repair or industrial maintenance requirements with Kaotheem Energy Services. Contact our team at info@kaotheem.com to discuss your project."
    />
  );
}
