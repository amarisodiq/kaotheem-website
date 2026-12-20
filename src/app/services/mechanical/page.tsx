import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Industrial Mechanical Services in Nigeria",
  description:
    "Kaotheem Energy Services provides industrial mechanical services in Nigeria, including equipment installation, maintenance, inspection, repairs, component replacement and shutdown maintenance for oil and gas facilities.",
  alternates: {
    canonical: "/services/mechanical",
  },
  openGraph: {
    title: "Industrial Mechanical Services in Nigeria",
    description:
      "Explore industrial mechanical equipment installation, maintenance, inspection, repairs and shutdown maintenance services by Kaotheem Energy Services in Nigeria.",
    url: "/services/mechanical",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What mechanical services does Kaotheem Energy Services provide?",
    answer:
      "Kaotheem provides industrial mechanical services covering equipment installation, maintenance, inspection, repairs, component replacement and shutdown maintenance, depending on project requirements.",
  },
  {
    question:
      "Does Kaotheem handle industrial mechanical equipment installation?",
    answer:
      "Yes. Kaotheem undertakes mechanical equipment and machinery installation for industrial facilities and projects according to technical specifications and the agreed scope of work.",
  },
  {
    question: "Does Kaotheem provide mechanical equipment repairs?",
    answer:
      "Yes. Our mechanical services include equipment repairs and replacement of worn or damaged components based on equipment condition and project requirements.",
  },
  {
    question: "Why is mechanical equipment maintenance important?",
    answer:
      "Regular mechanical maintenance helps identify developing faults, reduce unexpected equipment failures and support the reliable operation of industrial machinery and systems.",
  },
  {
    question: "Does Kaotheem provide shutdown maintenance?",
    answer:
      "Kaotheem undertakes mechanical maintenance activities during planned industrial shutdowns and facility maintenance periods, subject to project scope and resource availability.",
  },
  {
    question:
      "Which industries can benefit from Kaotheem's mechanical services?",
    answer:
      "Our mechanical services are relevant to oil and gas facilities, offshore installations, industrial processing plants, marine infrastructure and manufacturing facilities.",
  },
  {
    question: "How can I request mechanical services in Nigeria?",
    answer:
      "Contact Kaotheem Energy Services at info@kaotheem.com with your equipment details, project location and mechanical service requirements. Our team can review your enquiry and discuss the next steps.",
  },
];

export default function MechanicalServicesPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Industrial Mechanical Engineering"
      title="Mechanical"
      highlightedTitle="Services"
      description="Industrial mechanical installation, maintenance, inspection and repair services for oil and gas facilities, offshore installations and industrial operations in Nigeria. We address equipment and machinery requirements to support dependable facility operations."

      heroImage="/images/industrial-facility.jpeg"
      heroImageAlt="Industrial facility with mechanical equipment and infrastructure"

      introEyebrow="Industrial Mechanical Services"
      introTitle="Supporting Equipment Performance and Reliability"
      introParagraphs={[
        "Mechanical equipment and machinery are essential to the operation of industrial facilities. Pumps, rotating equipment, mechanical assemblies and other industrial systems require proper installation, inspection and maintenance to support dependable performance.",
        "Kaotheem Energy Services provides mechanical services for oil and gas facilities and other industrial projects in Nigeria. Our service scope includes mechanical equipment installation, preventive and corrective maintenance, equipment inspection, repairs, component replacement and shutdown maintenance.",
        "We approach each assignment according to equipment condition, technical specifications, operating requirements and site conditions. Our objective is to deliver practical mechanical solutions that support equipment performance, operational reliability and safe working practices.",
      ]}
      introImage="/images/industrial-maintenance-team.jpeg"
      introImageAlt="Industrial maintenance personnel working on mechanical equipment"

      capabilitiesEyebrow="Our Mechanical Capabilities"
      capabilitiesTitle="Mechanical Installation, Maintenance and Repair"
      capabilitiesDescription="Mechanical services designed around industrial machinery, equipment condition and facility maintenance requirements."
      capabilities={[
        {
          number: "01",
          title: "Mechanical Equipment Installation",
          description:
            "Installation of industrial mechanical equipment, machinery and associated components according to project specifications and technical requirements.",
        },
        {
          number: "02",
          title: "Preventive and Corrective Maintenance",
          description:
            "Planned maintenance and corrective work to identify equipment issues, address faults and support reliable mechanical system operation.",
        },
        {
          number: "03",
          title: "Mechanical Equipment Inspection",
          description:
            "Inspection of mechanical equipment and components to assess their condition and identify potential defects or maintenance requirements.",
        },
        {
          number: "04",
          title: "Mechanical Equipment Repairs",
          description:
            "Repair of industrial mechanical equipment and systems based on equipment condition, technical requirements and the agreed project scope.",
        },
        {
          number: "05",
          title: "Mechanical Component Replacement",
          description:
            "Replacement of worn or damaged mechanical components to help restore equipment condition and maintain operational performance.",
        },
        {
          number: "06",
          title: "Shutdown and Turnaround Maintenance",
          description:
            "Mechanical maintenance activities during planned industrial shutdowns and turnaround periods to address equipment and facility requirements.",
        },
      ]}

      applicationsEyebrow="Industries We Serve"
      applicationsTitle="Mechanical Services Across Industrial Sectors"
      applicationsDescription="Supporting mechanical equipment and maintenance requirements across different industrial operating environments."
      applications={[
        "Oil and Gas Facilities",
        "Offshore Installations",
        "Industrial Processing Plants",
        "Petrochemical Facilities",
        "Marine and Offshore Infrastructure",
        "Manufacturing Facilities",
      ]}

      relatedTitle="Explore Related Services"
      relatedDescription="Discover other Kaotheem engineering, inspection and maintenance services that complement our mechanical solutions."
      relatedLinks={[
        {
          title: "Asset Integrity & Inspection",
          description:
            "Inspection and asset integrity services for industrial equipment and structures.",
          href: "/services/asset-integrity",
        },
        {
          title: "Engineering & Procurement",
          description:
            "Engineering solutions and procurement support for industrial projects.",
          href: "/services/engineering-procurement",
        },
        {
          title: "Fabrication / Maintenance & Repair",
          description:
            "Fabrication, maintenance and repair support for industrial facilities.",
          href: "/services/fabrication-maintenance-repair",
        },
      ]}

      faqs={faqs}

      finalTitle="Looking for Industrial Mechanical Services?"
      finalDescription="Contact Kaotheem Energy Services to discuss your mechanical equipment installation, maintenance, inspection or repair requirements. Email info@kaotheem.com to discuss your project."
    />
  );
}
