import type { Metadata } from "next";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";

export const metadata: Metadata = {
  title: "NDT Training & Technical Consultancy in Nigeria",
  description:
    "Kaotheem Energy Services provides NDT training support and technical consultancy covering ultrasonic testing, radiographic testing, magnetic particle testing and penetrant testing in Nigeria.",
  alternates: {
    canonical: "/services/training-consultancy",
  },
  openGraph: {
    title: "NDT Training & Technical Consultancy | Kaotheem",
    description:
      "Explore NDT training programmes covering UT, PAUT, TOFD, RT, MT and PT, alongside technical consultancy for industrial inspection operations.",
    url: "/services/training-consultancy",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

export default function TrainingConsultancyPage() {
  return (
    <ServiceDetailLayout
      eyebrow="NDT Training & Technical Development"
      title="NDT Training &"
      highlightedTitle="Consultancy"
      description="Developing technical knowledge and inspection capabilities through NDT training support, specialised testing methods and technical consultancy for industrial applications."
      heroImage="/images/services/ndt-trainees-classroom-training.webp"
      heroImageAlt="Non-destructive testing inspection activity"

      introEyebrow="Training & Consultancy"
      introTitle="Building Expertise in Non-Destructive Testing"
      introParagraphs={[
        "Non-Destructive Testing plays an important role in assessing material condition, identifying discontinuities and supporting the integrity of industrial assets without damaging the components being examined. Understanding inspection methods, equipment and applicable procedures is essential to effective NDT operations.",
        "Kaotheem Energy Services provides NDT training and technical consultancy for organisations and personnel involved in inspection and asset integrity activities. Our training covers conventional and advanced testing methods, inspection techniques, equipment applications and practical understanding of industrial inspection requirements. Participants who successfully complete the training receive a Certificate of Completion from Kaotheem Energy Services.",
      ]}
      introImage="/images/services/ndt-inspection-demonstration.webp"
      introImageAlt="Industrial NDT technician carrying out inspection work"

      capabilitiesEyebrow="NDT Programs"
      capabilitiesTitle="NDT Training Programs"
      capabilitiesDescription="Technical training programmes covering conventional and specialised non-destructive testing methods, inspection techniques and industrial applications."
      capabilities={[
        {
          number: "01",
          title: "Ultrasonic Testing (UT)",
          description:
            "Training areas include Conventional UT, Phased Array Ultrasonic Testing (PAUT), Time of Flight Diffraction (TOFD) and Corrosion Mapping.",
        },
        {
          number: "02",
          title: "Radiographic Testing (RT)",
          description:
            "Training areas include Conventional Radiographic Testing, Digital Radiography, Radiographic Film Interpretation and Radiation Safety.",
        },
        {
          number: "03",
          title: "Magnetic Particle Testing (MT)",
          description:
            "Training areas include Visible Magnetic Particle Testing, Fluorescent Magnetic Particle Testing, Yoke Techniques and Prod Techniques.",
        },
        {
          number: "04",
          title: "Penetrant Testing (PT)",
          description:
            "Training areas include Visible Penetrant Testing, Fluorescent Penetrant Testing, Water-Washable Penetrants and Post-Emulsifiable Penetrants.",
        },
        {
          number: "05",
          title: "Eddy Current Testing (ET)",
          description:
            "Training areas include conventional Eddy Current Testing, surface inspection, tube inspection, conductivity measurement and electromagnetic testing applications.",
        },
      ]}

      applicationsEyebrow="Who We Support"
      applicationsTitle="Supporting NDT Professionals & Industrial Operations"
      applicationsDescription="NDT training support and technical consultancy for organisations and personnel involved in inspection, quality control and asset integrity."
      applications={[
        "Oil and Gas Operators",
        "NDT Technicians",
        "Inspection Companies",
        "Welding and Fabrication Teams",
        "Asset Integrity Personnel",
        "Industrial Maintenance Teams",
      ]}

      relatedTitle="Explore Related Services"
      relatedDescription="Explore our inspection and technical services supporting industrial quality control and asset integrity."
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
            "Inspection and assessment support for industrial assets.",
          href: "/services/asset-integrity",
        },
      ]}

      finalTitle="Looking to Strengthen Your NDT Capabilities?"
      finalDescription="Contact Kaotheem Energy Services to discuss NDT training support, specialised inspection methods and technical consultancy requirements."
    />
  );
}
