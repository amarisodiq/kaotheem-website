import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "Tank Cleaning & Desludging Services in Nigeria",
  description:
    "Kaotheem Energy Services provides industrial tank cleaning and desludging support for oil and gas facilities, tank farms, refineries and industrial storage facilities in Nigeria.",
  alternates: {
    canonical: "/services/tank-cleaning-desludging",
  },
  openGraph: {
    title: "Tank Cleaning & Desludging Services | Kaotheem",
    description:
      "Industrial storage tank cleaning, sludge removal and tank maintenance support for oil and gas and industrial facilities in Nigeria.",
    url: "/services/tank-cleaning-desludging",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const faqs = [
  {
    question: "What is industrial tank cleaning?",
    answer:
      "Industrial tank cleaning involves removing accumulated sludge, sediments, residues and other unwanted materials from storage tanks to support maintenance, inspection and continued operations.",
  },
  {
    question: "What is tank desludging?",
    answer:
      "Tank desludging is the process of removing accumulated sludge and settled materials from the bottom of storage tanks using suitable cleaning and removal methods.",
  },
  {
    question: "Which types of tanks can be cleaned?",
    answer:
      "Tank cleaning requirements may apply to industrial storage tanks used for petroleum products, crude oil, chemicals and other stored materials. The cleaning approach depends on the tank design and its previous contents.",
  },
  {
    question: "Why is regular tank cleaning important?",
    answer:
      "Tank cleaning helps remove accumulated residues, prepares tanks for inspection and maintenance, and supports effective storage facility management.",
  },
  {
    question: "Can tank cleaning be carried out before inspection?",
    answer:
      "Yes. Tank cleaning and desludging may be required before internal inspection, maintenance or repair activities, depending on the inspection scope and tank condition.",
  },
  {
    question: "How can I request tank cleaning services?",
    answer:
      "Contact Kaotheem Energy Services at info@kaotheem.com with your facility location, tank details, previous contents and cleaning requirements.",
  },
];

export default function TankCleaningDesludgingPage() {
  return (
    <ServiceDetailLayout
      eyebrow="Industrial Cleaning & Maintenance"
      title="Tank Cleaning &"
      highlightedTitle="Desludging"
      description="Industrial tank cleaning and sludge removal support to help maintain storage facilities, remove accumulated residues and prepare tanks for inspection and maintenance."

      heroImage="/images/services/tank-cleaning.webp"
      heroImageAlt="Industrial storage tank cleaning operation"

      introEyebrow="Tank Cleaning & Desludging"
      introTitle="Maintaining Clean & Serviceable Storage Tanks"
      introParagraphs={[
        "Industrial storage tanks can accumulate sludge, sediments, scale and product residues during normal operation. These materials may affect storage capacity, complicate inspection activities and create additional maintenance requirements.",
        "Kaotheem Energy Services provides tank cleaning and desludging support for industrial storage facilities. Cleaning requirements and methods are determined by tank configuration, previous contents, accumulated materials and project specifications.",
        "Tank cleaning activities can support internal inspection, maintenance, repair and preparation for returning storage facilities to service. Each project requires appropriate planning, risk assessment and safety controls.",
      ]}
      introImage="/images/services/industrial-tank-cleaning.webp"
      introImageAlt="Industrial tank maintenance and cleaning activity"

      capabilitiesEyebrow="Our Capabilities"
      capabilitiesTitle="Tank Cleaning & Desludging Services"
      capabilitiesDescription="Cleaning and maintenance activities tailored to tank condition, stored materials and project requirements."
      capabilities={[
        {
          number: "01",
          title: "Industrial Tank Cleaning",
          description:
            "Cleaning support for industrial storage tanks to remove accumulated residues, deposits and unwanted materials.",
        },
        {
          number: "02",
          title: "Tank Desludging",
          description:
            "Removal of accumulated sludge and settled materials from tank floors and other designated areas.",
        },
        {
          number: "03",
          title: "Sludge & Residue Removal",
          description:
            "Removal and handling of accumulated product residues and deposits according to the agreed cleaning scope.",
        },
        {
          number: "04",
          title: "Tank Floor Cleaning",
          description:
            "Cleaning of accessible tank floor areas to remove settled deposits and prepare surfaces for subsequent activities.",
        },
        {
          number: "05",
          title: "Pre-Inspection Cleaning",
          description:
            "Tank cleaning support ahead of internal inspections, condition assessments and maintenance activities.",
        },
        {
          number: "06",
          title: "Tank Maintenance Preparation",
          description:
            "Preparation of storage tanks for planned maintenance, repair and other approved project activities.",
        },
      ]}

      applicationsEyebrow="Where We Work"
      applicationsTitle="Industrial Storage Facilities"
      applicationsDescription="Tank cleaning and desludging support for facilities that store petroleum products, industrial materials and other process liquids."
      applications={[
        "Oil and Gas Facilities",
        "Petroleum Storage Terminals",
        "Tank Farms",
        "Refineries",
        "Petrochemical Facilities",
        "Industrial Storage Facilities",
      ]}

      relatedTitle="Explore Related Services"
      relatedDescription="Explore other services that support storage tank inspection, maintenance and asset integrity."
      relatedLinks={[
        {
          title: "Tank Inspection",
          description:
            "Inspection and condition assessment of industrial storage tanks.",
          href: "/services/tank-inspection",
        },
        {
          title: "Conventional NDT",
          description:
            "Non-destructive testing methods for industrial inspection.",
          href: "/services/conventional-ndt",
        },
        {
          title: "Fabrication / Maintenance & Repair",
          description:
            "Fabrication, maintenance and repair support for industrial facilities.",
          href: "/services/fabrication-maintenance-repair",
        },
      ]}

      faqs={faqs}

      finalTitle="Planning a Tank Cleaning Project?"
      finalDescription="Contact Kaotheem Energy Services to discuss your industrial tank cleaning, sludge removal and storage tank maintenance requirements."
    />
  );
}
