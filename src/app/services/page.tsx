import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "NDT & Inspection Services in Nigeria | Kaotheem",
  description:
    "Kaotheem Energy Services Ltd provides conventional and advanced non-destructive testing (NDT), asset integrity, rope access, marine inspection and engineering services in Nigeria.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "NDT & Inspection Services in Nigeria | Kaotheem",
    description:
      "Explore Kaotheem's non-destructive testing, advanced inspection, asset integrity, marine and engineering services in Nigeria.",
    url: "/services",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const services = [
  {
    number: "01",
    title: "Conventional NDT Services",
    description:
      "Non-destructive testing methods for examining materials, welds and industrial components without damaging their intended function.",
    category: "Inspection & Testing",
    scope: [
      "Visual Testing (VT)",
      "Ultrasonic Testing (UT)",
      "Magnetic Particle Testing (MT)",
      "Liquid Penetrant Testing (PT)",
      "Radiographic Testing (RT)",
      "Eddy Current Testing (ET)",
      "Positive Material Identification (PMI)",
    ],
    href: "/services/conventional-ndt",
  },
  {
    number: "02",
    title: "Advanced NDT Services",
    description:
      "Specialized inspection techniques for evaluating welds, pipelines, structures and critical industrial components.",
    category: "Advanced Inspection",
    scope: [
      "Phased Array Ultrasonic Testing (PAUT)",
      "Time of Flight Diffraction (TOFD)",
      "Long Range Ultrasonic Testing (LRUT)",
      "Guided Wave Ultrasonic Testing (GWUT)",
      "Pulsed Eddy Current (PEC)",
      "Alternating Current Field Measurement (ACFM)",
      "Automated Ultrasonic Testing (AUT)",
      "Digital Radiography (DR)",
      "Internal Rotary Inspection System (IRIS)",
      "Remote Field Testing (RFT)",
      "Near Field Testing (NFT)",
      "Magnetic Flux Leakage (MFL)",
      "Short Range Ultrasonic Testing (SRUT)",
    ],
    href: "/services/advanced-ndt",
  },
  {
    number: "03",
    title: "Asset Integrity & Inspection Services",
    description:
      "Inspection and engineering support for assessing asset condition, identifying deterioration and supporting integrity management.",
    category: "Asset Integrity",
    scope: [
      "Asset condition assessment",
      "Corrosion monitoring",
      "Risk-based inspection support",
      "Fitness-for-service assessment",
    ],
    href: "/services/asset-integrity",
  },
  {
    number: "04",
    title: "Rope Access Services",
    description:
      "Specialized access solutions for inspection and maintenance activities in elevated and difficult-to-reach industrial locations.",
    category: "Specialized Services",
    scope: [
      "Industrial rope access",
      "Elevated structure access",
      "Offshore access support",
      "Inspection access",
    ],
    href: "/services/rope-access",
  },
  {
    number: "05",
    title: "Engineering & Procurement Services",
    description:
      "Engineering coordination and procurement support for industrial projects, equipment and operational requirements.",
    category: "Project Support",
    scope: [
      "Engineering support",
      "Technical procurement",
      "Equipment sourcing",
      "Material coordination",
    ],
    href: "/services/engineering-procurement",
  },
  {
    number: "06",
    title: "Training & Consultancy Services",
    description:
      "Technical training and consultancy support for inspection, engineering and industrial operations.",
    category: "Professional Services",
    scope: [
      "Technical training",
      "NDT consultancy",
      "Engineering consultancy",
      "Technical advisory",
    ],
    href: "/services/training-consultancy",
  },
  {
    number: "07",
    title: "Civil & Construction Services",
    description:
      "Civil engineering and construction support for industrial infrastructure and development projects.",
    category: "Construction",
    scope: [
      "Civil works",
      "Structural construction",
      "Foundation works",
      "Infrastructure support",
    ],
    href: "/services/civil-construction",
  },
  {
    number: "08",
    title: "Helideck Inspection Services",
    description:
      "Inspection and assessment of offshore helidecks and associated facilities.",
    category: "Inspection",
    scope: [
      "Helideck condition inspection",
      "Structural assessment",
      "Safety equipment inspection",
      "Inspection reporting",
    ],
    href: "/services/helideck-inspection",
  },
  {
    number: "09",
    title: "Tank Inspection Services",
    description:
      "Inspection and condition assessment of industrial storage tanks to help identify corrosion, defects and structural deterioration.",
    category: "Inspection",
    scope: [
      "Storage tank inspection",
      "Corrosion assessment",
      "Weld inspection",
      "Leak detection",
    ],
    href: "/services/tank-inspection",
  },
  {
    number: "10",
    title: "Tank Cleaning & Desludging",
    description:
      "Tank cleaning and sludge removal support for industrial storage facilities and hydrocarbon storage operations.",
    category: "Industrial Services",
    scope: [
      "Tank cleaning",
      "Sludge removal",
      "Tank preparation",
      "Waste handling",
    ],
    href: "/services/tank-cleaning-desludging",
  },
  {
    number: "11",
    title: "Hull & Structural Inspection",
    description:
      "Inspection services for marine vessels, offshore structures and industrial steel structures.",
    category: "Marine & Structural",
    scope: [
      "Hull condition inspection",
      "Structural inspection",
      "Corrosion assessment",
      "NDT support",
    ],
    href: "/services/hull-structural-inspection",
  },
  {
    number: "12",
    title: "Hull Cleaning Services",
    description:
      "Marine hull cleaning services to remove accumulated marine growth and fouling from vessel surfaces.",
    category: "Marine Services",
    scope: [
      "Underwater hull cleaning",
      "Marine growth removal",
      "Hull surface cleaning",
      "Propeller cleaning",
    ],
    href: "/services/hull-cleaning",
  },
  {
    number: "13",
    title: "NDT Consumables",
    description:
      "Supply of non-destructive testing consumables and inspection materials for industrial inspection operations.",
    category: "Products & Supply",
    scope: [
      "Magnetic particle testing materials",
      "Penetrant testing materials",
      "Inspection accessories",
      "NDT supplies",
    ],
    href: "/products",
  },
  {
    number: "14",
    title: "Engineering & Software Solutions",
    description:
      "Engineering support and digital solutions designed to address technical and operational requirements.",
    category: "Digital Solutions",
    scope: [
      "Engineering solutions",
      "Custom software",
      "Technical data management",
      "Digital workflow support",
    ],
    href: "/services/engineering-software-solutions",
  },
  {
    number: "15",
    title: "Equipment Hiring & Sales",
    description:
      "Equipment supply and rental support for non-destructive testing, inspection and industrial operations.",
    category: "Equipment & Supply",
    scope: [
      "NDT equipment rental",
      "Inspection equipment sales",
      "Equipment sourcing",
      "Technical support",
    ],
    href: "/services/equipment-hiring-sales",
  },
  {
    number: "16",
    title: "Crewing Services",
    description:
      "Provision of qualified maritime personnel to support vessel operations, offshore activities and marine workforce requirements.",
    category: "Marine Services",
    scope: [
      "Marine crew recruitment",
      "Deck officers and ratings",
      "Engine officers and ratings",
      "Crew placement and coordination",
    ],
    href: "/services/crewing",
  },
  {
    number: "17",
    title: "Ship Chartering Services",
    description:
      "Vessel chartering solutions to support marine transportation, offshore operations and specialized maritime requirements.",
    category: "Marine Services",
    scope: [
      "Vessel chartering",
      "Offshore support vessels",
      "Marine transportation",
      "Vessel sourcing and coordination",
    ],
    href: "/services/ship-chartering",
  },
  {
    number: "18",
    title: "Ship Management Services",
    description:
      "Vessel management support covering operational coordination, maintenance oversight and marine compliance requirements.",
    category: "Marine Services",
    scope: [
      "Technical management",
      "Vessel maintenance coordination",
      "Crew management",
      "Operational support",
    ],
    href: "/services/ship-management",
  },
  {
    number: "19",
    title: "Manpower Supply Services",
    description:
      "Technical workforce support for inspection, engineering, maintenance and industrial operations.",
    category: "Workforce Solutions",
    scope: [
      "NDT technicians",
      "Inspection personnel",
      "Engineering personnel",
      "Technical manpower",
    ],
    href: "/services/manpower-supply",
  },
  {
    number: "20",
    title: "Fabrication / Maintenance & Repair Services",
    description:
      "Industrial fabrication, structural steelwork, pipe fabrication, welding, equipment repairs and maintenance solutions for oil and gas and industrial facilities.",
    category: "Fabrication",
    scope: [
      "Structural steel fabrication",
      "Pipe fabrication and welding",
      "Metal fabrication and equipment assembly",
      "Equipment installation and modification",
      "Preventive and corrective maintenance",
      "Industrial equipment repairs",
      "Shutdown and turnaround maintenance",
    ],
    href: "/services/fabrication-maintenance-repair",
  },
  {
    number: "21",
    title: "Electrical Services",
    description:
      "Electrical engineering, installation and maintenance support for industrial facilities and equipment.",
    category: "Engineering",
    scope: [
      "Electrical installation",
      "Electrical maintenance",
      "Fault diagnosis",
      "Electrical system support",
    ],
    href: "/services/electrical",
  },
  {
    number: "22",
    title: "Instrumentation Services",
    description:
      "Technical support for industrial instrumentation, measurement devices and process control systems.",
    category: "Technical Services",
    scope: [
      "Instrument installation",
      "Calibration support",
      "Instrument maintenance",
      "Control system support",
    ],
    href: "/services/instrumentation",
  },
  {
    number: "23",
    title: "Fabric Maintenance Services",
    description:
      "Maintenance solutions for protecting and preserving industrial structures, equipment and facility surfaces.",
    category: "Maintenance",
    scope: [
      "Surface preparation",
      "Protective coating",
      "Corrosion protection",
      "Structural maintenance",
    ],
    href: "/services/fabric-maintenance",
  },
  {
    number: "24",
    title: "Mechanical Services",
    description:
      "Mechanical engineering and technical support for industrial equipment, machinery and operational facilities.",
    category: "Engineering",
    scope: [
      "Mechanical installation",
      "Equipment maintenance",
      "Mechanical repairs",
      "Equipment servicing",
    ],
    href: "/services/mechanical",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#071321] text-white">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden border-b border-white/10">
        <Image
          src="/images/offshore-platform.png"
          alt="Offshore industrial engineering environment"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Background overlays */}
        <div className="absolute inset-0 bg-[#071321]/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071321] via-[#071321]/80 to-[#071321]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071321] via-transparent to-transparent" />

        <div className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
          <div className="max-w-3xl">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-10 bg-blue-500" />

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                Our Capabilities
              </p>
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Non-Destructive Testing &
              <span className="mt-2 block text-blue-400">
                Inspection Services in Nigeria.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Kaotheem Energy Services Ltd provides conventional and advanced
              non-destructive testing (NDT), asset integrity, industrial
              inspection and specialized engineering services for the oil and
              gas, marine and industrial sectors in Nigeria.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#our-services"
                className="bg-blue-600 px-7 py-4 text-sm font-semibold transition hover:bg-blue-500"
              >
                Explore Our Services →
              </a>

              <a
                href="/contact"
                className="border border-white/30 px-7 py-4 text-sm font-semibold transition hover:border-blue-400 hover:text-blue-400"
              >
                Request a Quotation
              </a>
            </div>

            <div className="mt-16 flex flex-wrap gap-x-10 gap-y-5 border-t border-white/20 pt-8">
              <div>
                <p className="text-sm font-semibold">Conventional NDT</p>
                <p className="mt-1 text-xs text-slate-400">
                  Inspection & Testing
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold">Advanced NDT</p>
                <p className="mt-1 text-xs text-slate-400">
                  Advanced Inspection
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold">Asset Integrity</p>
                <p className="mt-1 text-xs text-slate-400">
                  Industrial Solutions
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES INTRODUCTION */}
      <section
        id="our-services"
        className="border-b border-white/10 bg-[#0a1929]"
      >
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <ScrollReveal>
            <div className="mb-16 max-w-2xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                What We Do
              </p>

              <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                Inspection &
                <span className="block text-blue-400">
                  Engineering Solutions for Industry
                </span>
              </h2>

              <p className="mt-7 text-base leading-8 text-slate-400">
                Our services support the inspection, maintenance and integrity
                of industrial assets. We deliver non-destructive testing,
                advanced inspection, marine services and specialized engineering
                solutions for clients across Nigeria.
              </p>
            </div>
          </ScrollReveal>

          {/* SERVICES GRID */}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ScrollReveal key={service.number}>
                <Link
                  href={service.href}
                  className="group flex h-full flex-col border border-white/10 bg-[#0d2034] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-500/60 hover:bg-[#10263e]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-blue-400">
                      {service.number}
                    </span>
                    <span className="border border-white/10 px-3 py-2 text-[10px] uppercase tracking-wider text-slate-400">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-bold leading-snug transition group-hover:text-blue-400">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {service.description}
                  </p>

                  <div className="mt-7">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-slate-300">
                      Service Scope
                    </p>

                    <ul className="space-y-3">
                      {service.scope.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-slate-400"
                        >
                          <span className="mt-1 text-blue-400">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-6">
                    <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      Explore Service
                    </span>
                    <span className="text-lg text-blue-400 transition group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* NDT CAPABILITIES */}
      <section className="bg-[#071321]">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
          {/* Image */}
          <ScrollReveal direction="left">
            <div className="relative">
              <div className="absolute -left-5 -top-5 h-32 w-32 border-l border-t border-blue-500/50" />

              <div className="relative aspect-[4/5] overflow-hidden border border-white/10">
                <Image
                  src="/images/ndt-field-inspection.jpeg"
                  alt="Non-destructive testing field inspection"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition duration-700 hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071321]/80 via-transparent to-transparent" />

                <div className="absolute bottom-7 left-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                    Inspection & Testing
                  </p>

                  <h3 className="mt-2 text-2xl font-bold">
                    Non-Destructive Testing
                  </h3>
                </div>
              </div>

              <div className="absolute -bottom-5 -right-5 h-32 w-32 border-b border-r border-blue-500/50" />
            </div>
          </ScrollReveal>

          {/* Text */}
          <ScrollReveal direction="right">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                Inspection Expertise
              </p>

              <h2 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl">
                Conventional & Advanced
                <span className="block text-blue-400">
                  Non-Destructive Testing (NDT).
                </span>
              </h2>

              <p className="mt-7 leading-8 text-slate-400">
                We provide non-destructive testing (NDT) services to help assess
                material condition, identify defects and evaluate the integrity
                of industrial assets without causing damage. Our inspection
                methods support quality control, maintenance and asset integrity
                across industrial operations.
              </p>

              <div className="mt-9 space-y-5">
                <div className="border-l-2 border-blue-500 pl-5">
                  <h3 className="font-semibold">Conventional NDT</h3>

                  <p className="mt-2 text-sm leading-7 text-slate-400">
                    Visual Testing (VT), Ultrasonic Testing (UT), Eddy Current
                    Testing (ET), Magnetic Particle Testing (MT), Liquid
                    Penetrant Testing (PT), Radiographic Testing (RT) and
                    Positive Material Identification (PMI).
                  </p>
                </div>

                <div className="border-l-2 border-blue-500 pl-5">
                  <h3 className="font-semibold">Advanced NDT</h3>

                  <p className="mt-2 text-sm leading-7 text-slate-400">
                    PAUT, TOFD, LRUT, GWUT, PEC, ACFM, AUT, Digital Radiography,
                    IRIS, RFT, NFT, MFL and SRUT.
                  </p>
                </div>
              </div>

              <a
                href="/contact"
                className="mt-10 inline-flex items-center gap-3 border-b border-blue-500 pb-3 text-sm font-semibold text-blue-400 transition hover:text-white"
              >
                Discuss Inspection Requirements →
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="border-t border-white/10 bg-[#0a1929]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-28">
          <ScrollReveal>
            <div className="relative overflow-hidden border border-blue-500/20 bg-[#0d2034] p-8 md:p-14">
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl" />

              <div className="relative flex flex-col justify-between gap-10 md:flex-row md:items-center">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                    Work With Kaotheem
                  </p>

                  <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
                    Have an Engineering Project?
                    <span className="block text-blue-400">
                      Let's Discuss Your Requirements.
                    </span>
                  </h2>

                  <p className="mt-5 leading-8 text-slate-400">
                    Contact our team to discuss your inspection, engineering,
                    maintenance or technical service needs.
                  </p>
                </div>

                <a
                  href="/contact"
                  className="inline-flex shrink-0 items-center justify-center bg-blue-600 px-8 py-5 text-sm font-semibold transition hover:bg-blue-500"
                >
                  Contact Our Team →
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
