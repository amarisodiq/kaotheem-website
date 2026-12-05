import Image from "next/image";
import type { Metadata } from "next";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Advanced NDT Services in Nigeria and Sub-Saharan Africa | Kaotheem",
  description:
  "Kaotheem Energy Services provides advanced NDT inspection in Nigeria, including PAUT, TOFD, PEC, ACFM, LRUT, AUT and tube inspection for industrial assets, pipelines and welds.",
  alternates: {
    canonical: "/services/advanced-ndt",
  },
  openGraph: {
    title: "Advanced NDT Services in Nigeria | Kaotheem",
    description:
      "Explore advanced non-destructive testing and specialized industrial inspection services by Kaotheem Energy Services Ltd.",
    url: "/services/advanced-ndt",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const methods = [
  {
    code: "LRUT",
    title: "Long Range Ultrasonic Testing",
    description:
      "Ultrasonic screening used to examine extended sections of suitable pipework from a single inspection location.",
    inspectionFocus: ["Corrosion", "Wall loss", "Changes in pipe condition"],
  },
  {
    code: "GWUT / CUPS",
    title: "Guided Wave Ultrasonic Testing / Corrosion Under Pipe Supports",
    description:
      "Guided wave technology used to screen suitable structures and piping for changes that may indicate corrosion or other defects.",
    inspectionFocus: [
      "Corrosion",
      "Wall loss",
      "Changes in piping and structures",
    ],
  },
  {
    code: "PAUT",
    title: "Phased Array Ultrasonic Testing",
    description:
      "An advanced ultrasonic technique using multiple elements and controlled beam angles to examine welds and components.",
    inspectionFocus: ["Weld flaws", "Lack of fusion", "Incomplete penetration"],
  },
  {
    code: "PEC",
    title: "Pulsed Eddy Current Testing",
    description:
      "An electromagnetic inspection technique used to assess corrosion and wall loss in suitable ferromagnetic structures, including through insulation.",
    inspectionFocus: [
      "Corrosion beneath insulation",
      "Wall loss",
      "Changes in material thickness",
    ],
  },
  {
    code: "ACFM",
    title: "Alternating Current Field Measurement",
    description:
      "An electromagnetic inspection method used to detect and size surface-breaking cracks in suitable conductive materials.",
    inspectionFocus: [
      "Surface-breaking cracks",
      "Crack length",
      "Crack depth estimation",
    ],
  },
  {
    code: "TOFD",
    title: "Time of Flight Diffraction",
    description:
      "An ultrasonic technique that uses diffracted signals to detect and size weld discontinuities.",
    inspectionFocus: [
      "Weld discontinuities",
      "Flaw height sizing",
      "Weld integrity assessment",
    ],
  },
  {
    code: "AUT",
    title: "Automated Ultrasonic Testing",
    description:
      "Automated ultrasonic inspection used to collect and record inspection data consistently across defined examination areas.",
    inspectionFocus: [
      "Weld discontinuities",
      "Inspection data mapping",
      "Weld examination coverage",
    ],
  },
  {
    code: "DRT",
    title: "Digital Radiographic Testing",
    description:
      "Radiographic examination using digital imaging technology to assess internal features and discontinuities in suitable components.",
    inspectionFocus: [
      "Internal discontinuities",
      "Porosity",
      "Slag inclusions",
    ],
  },
  {
    code: "IRIS",
    title: "Internal Rotary Inspection System",
    description:
      "An ultrasonic tube inspection technique used to assess tube wall condition and identify internal or external wall loss.",
    inspectionFocus: [
      "Internal tube wall loss",
      "External tube wall loss",
      "Tube wall thickness",
    ],
  },
  {
    code: "RFT",
    title: "Remote Field Testing",
    description:
      "An electromagnetic inspection technique commonly applied to the examination of suitable ferromagnetic tubes.",
    inspectionFocus: ["Tube wall loss", "Corrosion", "Pitting"],
  },
  {
    code: "NFT",
    title: "Near Field Testing",
    description:
      "An electromagnetic tube inspection technique used to assess localized conditions in suitable heat exchanger tubing.",
    inspectionFocus: [
      "Localized tube wall changes",
      "Conditions near tube supports",
      "Tube degradation",
    ],
  },
  {
    code: "MFL",
    title: "Magnetic Flux Leakage",
    description:
      "A magnetic inspection technique used to identify metal loss and discontinuities in suitable ferromagnetic materials.",
    inspectionFocus: ["Metal loss", "Corrosion", "Pitting"],
  },
  {
    code: "SRUT",
    title: "Short Range Ultrasonic Testing",
    description:
      "Ultrasonic screening used to examine selected areas of structures and components where access or geometry may limit conventional inspection.",
    inspectionFocus: [
      "Corrosion",
      "Wall loss",
      "Localized material deterioration",
    ],
  },
];

export default function AdvancedNDTPage() {
  return (
    <main className="min-h-screen bg-[#071321] text-white">
      {/* Hero */}
      <section className="relative flex min-h-[620px] items-center overflow-hidden">
        <Image
          src="/images/industrial-tube-inspection.jpeg"
          alt="Advanced non-destructive testing in an industrial facility"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-[#061321]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061321] via-[#061321]/75 to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-32 lg:px-10">
          <ScrollReveal direction="left">
            <div className="max-w-3xl">
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-10 bg-blue-500" />
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                  Advanced Inspection Technologies
                </span>
              </div>

              <h1 className="text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
                Advanced Non-Destructive
                <span className="block text-blue-400">
                  Testing (NDT) Services.
                </span>
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
                Kaotheem Energy Services provides advanced NDT solutions for
                inspecting critical industrial assets, evaluating material
                conditions and identifying defects that may not be detected
                through conventional inspection methods.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="/contact"
                  className="bg-blue-600 px-7 py-4 text-sm font-semibold transition hover:bg-blue-500"
                >
                  Request an Inspection →
                </a>

                <a
                  href="/services"
                  className="border border-white/30 px-7 py-4 text-sm font-semibold transition hover:border-blue-400 hover:text-blue-400"
                >
                  All Services
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Overview */}
      <section className="bg-[#0a1929]">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-2 lg:items-center lg:px-10 lg:py-28">
          <ScrollReveal direction="left">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                Advanced Inspection Capabilities
              </p>

              <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
                Advanced Inspection for Complex Industrial Assets.
              </h2>

              <p className="mt-7 leading-8 text-slate-400">
                Advanced Non-Destructive Testing uses specialized inspection
                techniques to examine materials, welds, pipelines, tubes and
                other industrial components. These methods help assess
                conditions that may require more specialized inspection
                approaches.
              </p>

              <p className="mt-5 leading-8 text-slate-400">
                Depending on the inspection method and application, advanced NDT
                can support corrosion assessment, wall-thickness evaluation,
                weld examination and the inspection of components that are
                difficult to access using conventional techniques.
              </p>

              <a
                href="/contact"
                className="mt-9 inline-flex items-center gap-3 border-b border-blue-500 pb-3 text-sm font-semibold text-blue-400 transition hover:text-white"
              >
                Discuss Your Inspection Requirements →
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="relative aspect-[4/3] overflow-hidden border border-white/10">
              <Image
                src="/images/long-range-ultrasonic-testing-2.jpg"
                alt="Industrial pipeline inspection using long range ultrasonic testing"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Methods */}
      <section className="bg-[#071321]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-28">
          <ScrollReveal>
            <div className="mb-16 max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                Our Advanced NDT Methods
              </p>

              <h2 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">
                Specialized Inspection
                <span className="block text-blue-400">Techniques.</span>
              </h2>

              <p className="mt-6 leading-8 text-slate-400">
                Our advanced NDT methods support the inspection of welds,
                pipelines, storage tanks, heat exchanger tubes and other
                critical industrial components. Each technique is selected
                according to the material, component geometry, access conditions
                and inspection objective.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {methods.map((method, index) => (
              <ScrollReveal key={method.code}>
                <article className="group h-full border border-white/10 bg-[#0d2034] p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-500/60">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.2em] text-blue-400">
                      METHOD {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="border border-blue-500/30 bg-blue-500/10 px-3 py-2 text-xs font-bold text-blue-400">
                      {method.code}
                    </span>
                  </div>

                  <h3 className="mt-9 text-xl font-bold">{method.title}</h3>

                  <p className="mt-5 text-sm leading-7 text-slate-400">
                    {method.description}
                  </p>

                  <div className="mt-6">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Inspection Focus
                    </h4>

                    <ul className="mt-4 space-y-2">
                      {method.inspectionFocus.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-slate-400"
                        >
                          <span className="text-blue-400">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-white/10 pt-5">
                    <a
                      href="/contact"
                      className="text-sm font-semibold text-blue-400 transition group-hover:text-white"
                    >
                      Make an Enquiry →
                    </a>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="border-y border-white/10 bg-[#0a1929]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2 lg:items-center lg:px-10">
          <ScrollReveal direction="left">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                Inspection Applications
              </p>

              <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
                Advanced NDT Inspection for Critical Industrial Assets.
              </h2>

              <p className="mt-6 leading-8 text-slate-400">
                Our advanced NDT methods support the inspection of pipelines,
                welds, storage tanks, heat exchanger tubes and offshore
                structures. Inspection techniques are selected according to the
                material, component geometry, access conditions and inspection
                requirements.
              </p>

              <a
                href="/contact"
                className="mt-9 inline-flex bg-blue-600 px-7 py-4 text-sm font-semibold transition hover:bg-blue-500"
              >
                Speak With Our Team →
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="grid grid-cols-2 gap-4">
              {[
                "Pipeline Systems",
                "Weld Examination",
                "Storage Tanks",
                "Heat Exchanger Tubes",
                "Offshore Structures",
                "Industrial Equipment",
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex min-h-28 items-center border border-white/10 bg-[#0d2034] p-5"
                >
                  <div>
                    <span className="text-xs font-semibold text-blue-400">
                      0{index + 1}
                    </span>

                    <h3 className="mt-3 text-sm font-semibold text-white">
                      {item}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* RELATED SERVICES */}
      <section className="bg-[#071321]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <ScrollReveal>
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
                Related Services
              </p>

              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                Explore More Inspection Solutions.
              </h2>

              <p className="mt-4 leading-8 text-slate-400">
                Explore other inspection and asset integrity services offered by
                Kaotheem Energy Services.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {[
                {
                  title: "Conventional NDT Services",
                  description:
                    "Conventional inspection methods for examining welds, materials and industrial components.",
                  href: "/services/conventional-ndt",
                },
                {
                  title: "Asset Integrity Services",
                  description:
                    "Inspection and engineering support for assessing industrial asset condition.",
                  href: "/services/asset-integrity",
                },
                {
                  title: "Tank Inspection Services",
                  description:
                    "Inspection and condition assessment of industrial storage tanks.",
                  href: "/services/tank-inspection",
                },
              ].map((service) => (
                <a
                  key={service.title}
                  href={service.href}
                  className="group border border-white/10 bg-[#0d2034] p-7 transition hover:-translate-y-1 hover:border-blue-500/60"
                >
                  <h3 className="text-xl font-bold transition group-hover:text-blue-400">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {service.description}
                  </p>

                  <span className="mt-7 inline-block text-sm font-semibold text-blue-400">
                    Explore Service →
                  </span>
                </a>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 py-16 md:flex-row md:items-center lg:px-10">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Need Advanced Inspection Support?
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-blue-100">
              Contact Kaotheem Energy Services to discuss your project and
              inspection requirements.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center bg-[#071321] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#10243a]"
          >
            Contact Our Team →
          </a>
        </div>
      </section>
    </main>
  );
}
