import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Engineering & Software Solutions in Nigeria",
  description:
    "Kaotheem Energy Services provides engineering and software solutions for industrial operations, technical workflows, inspection activities and engineering project requirements in Nigeria.",
  alternates: {
    canonical: "/services/engineering-software-solutions",
  },
  openGraph: {
    title: "Engineering & Software Solutions | Kaotheem",
    description:
      "Engineering support and digital solutions for industrial operations, technical processes and inspection workflows in Nigeria.",
    url: "/services/engineering-software-solutions",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What engineering and software solutions does Kaotheem provide?",
    answer:
      "Kaotheem Energy Services provides engineering-related support and software solutions tailored to industrial and technical project requirements. Contact our team to discuss your specific needs.",
  },
  {
    question:
      "Can software solutions support industrial inspection activities?",
    answer:
      "Digital tools can support inspection workflows, technical documentation, data organisation and reporting processes. The appropriate solution depends on the client's operational requirements.",
  },
  {
    question: "Does Kaotheem provide technical software support?",
    answer:
      "Software-related support can be discussed based on project requirements, intended applications and the technical scope of work.",
  },
  {
    question: "Can engineering solutions be tailored to a project?",
    answer:
      "Yes. Engineering requirements differ between projects. Contact our team with your technical requirements so the appropriate scope can be discussed.",
  },
  {
    question: "Which industries can benefit from these solutions?",
    answer:
      "Engineering and digital solutions may support oil and gas operations, industrial facilities, inspection activities, engineering projects and technical service providers.",
  },
  {
    question: "How can I make an enquiry?",
    answer:
      "Email info@kaotheem.com with your project details, technical requirements and the type of engineering or software solution you are seeking.",
  },
];

export default function EngineeringSoftwareSolutionsPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Engineering & Digital Solutions"
      title="Engineering &"
      highlightedTitle="Software Solutions"
      description="Engineering support and digital solutions designed to address technical requirements, improve workflows and support industrial and inspection operations."

      heroImage="/images/engineering-team.jpeg"
      heroImageAlt="Engineering professionals working on technical project requirements"

      introEyebrow="Engineering & Software Solutions"
      introTitle="Connecting Engineering Expertise with Digital Solutions"
      introParagraphs={[
        "Industrial operations increasingly depend on effective engineering processes, reliable technical information and digital tools that support project activities. The right engineering and software solutions can help organisations manage technical workflows, organise information and improve operational coordination.",
        "Kaotheem Energy Services provides engineering-related support and software solutions for industrial and technical applications. Our approach considers project requirements, operational processes and the intended use of each solution.",
        "From engineering support to digital tools for technical documentation, inspection workflows and information management, solutions are considered according to the specific needs and objectives of each project.",
      ]}
      introImage="/images/services/engineering-software-solutions.webp"
      introImageAlt="Engineering project team reviewing technical requirements"

      capabilitiesEyebrow="Our Capabilities"
      capabilitiesTitle="Engineering & Digital Support"
      capabilitiesDescription="Technical and digital solutions designed around industrial project requirements and operational needs."
      capabilities={[
        {
          number: "01",
          title: "Engineering Solutions",
          description:
            "Engineering-related support and technical solutions based on defined project specifications and operational requirements.",
        },
        {
          number: "02",
          title: "NDT Reporting Solutions",
          description:
            "Digital workflow concepts for organising inspection information, recording examination results and supporting the preparation of NDT reports.",
        },
        {
          number: "03",
          title: "Technical Documentation",
          description:
            "Digital organisation and management of engineering documents, technical records and project-related information.",
        },
        {
          number: "04",
          title: "Inspection Workflow Solutions",
          description:
            "Digital approaches to organising inspection activities, managing information and supporting technical reporting processes.",
        },
        {
          number: "05",
          title: "Industrial Digital Solutions",
          description:
            "Software-related solutions considered around industrial processes, operational requirements and technical information management.",
        },
        {
          number: "06",
          title: "Project Support Solutions",
          description:
            "Technical and digital support aimed at improving the coordination and organisation of engineering project activities.",
        },
      ]}

      applicationsEyebrow="Who We Support"
      applicationsTitle="Supporting Engineering & Industrial Operations"
      applicationsDescription="Engineering and digital solutions for organisations involved in technical operations, inspection and industrial project delivery."
      applications={[
        "Oil and Gas Companies",
        "NDT Inspection Companies",
        "Engineering Contractors",
        "Industrial Operators",
        "Asset Integrity Teams",
        "Technical Service Providers",
      ]}

      relatedTitle="Explore Related Services"
      relatedDescription="Explore other services connected to engineering, inspection and technical project requirements."
      relatedLinks={[
        {
          title: "Engineering & Procurement",
          description: "Engineering coordination and procurement support.",
          href: "/services/engineering-procurement",
        },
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
      ]}

      faqs={faqs}

      finalTitle="Have an Engineering or Software Requirement?"
      finalDescription="Contact Kaotheem Energy Services to discuss your engineering needs, technical workflows and software solution requirements."
    />
  );
}
