import Image from "next/image";
import type { Metadata } from "next";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Conventional NDT Services in Nigeria",
  description:
  "Kaotheem Energy Services provides conventional NDT services including Visual Testing (VT), Ultrasonic Testing (UT), Magnetic Particle Testing (MT), Liquid Penetrant Testing (PT), Radiographic Testing (RT), Eddy Current Testing (ET) and Positive Material Identification (PMI) in Nigeria.",
  alternates: {
    canonical: "/services/conventional-ndt",
  },
  openGraph: {
    title: "Conventional NDT Services | Kaotheem Energy Services",
    description:
      "Explore conventional non-destructive testing and inspection services from Kaotheem Energy Services Ltd.",
    url: "/services/conventional-ndt",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const methods = [
  {
    number: "01",
    code: "VT",
    title: "Visual Testing",
    description:
      "Visual examination of materials, welds and components to identify visible defects, surface damage, corrosion and other irregularities.",
    defects: [
      "Surface cracks",
      "Corrosion and rust",
      "Weld surface defects",
      "Dents and deformation",
      "Surface damage",
    ],
  },
  {
    number: "02",
    code: "UT",
    title: "Ultrasonic Testing",
    description:
      "Uses high-frequency sound waves to examine suitable materials and components for internal discontinuities and assess material thickness.",
    defects: [
      "Internal cracks",
      "Lack of fusion",
      "Laminations",
      "Internal inclusions",
      "Wall thinning",
    ],
  },
  {
    number: "03",
    code: "MT",
    title: "Magnetic Particle Testing",
    description:
      "Uses magnetic fields and magnetic particles to identify surface and near-surface discontinuities in suitable ferromagnetic materials.",
    defects: [
      "Surface cracks",
      "Near-surface cracks",
      "Seams",
      "Laps",
      "Weld discontinuities",
    ],
  },
  {
    number: "04",
    code: "PT",
    title: "Liquid Penetrant Testing",
    description:
      "Uses liquid penetrant to reveal surface-breaking discontinuities in suitable non-porous materials.",
    defects: [
      "Surface cracks",
      "Porosity open to the surface",
      "Pinholes",
      "Seams",
      "Surface-breaking weld defects",
    ],
  },
  {
    number: "05",
    code: "RT",
    title: "Radiographic Testing",
    description:
      "Uses X-rays or gamma rays to examine suitable components for internal discontinuities through radiographic imaging.",
    defects: [
      "Porosity",
      "Slag inclusions",
      "Internal cavities",
      "Incomplete penetration",
      "Some forms of lack of fusion",
    ],
  },
  {
    number: "06",
    code: "ET",
    title: "Eddy Current Testing",
    description:
      "Uses electromagnetic induction to examine electrically conductive materials for discontinuities and material variations.",
    defects: [
      "Surface cracks",
      "Near-surface cracks",
      "Corrosion",
      "Pitting",
      "Wall thickness variations",
    ],
  },
  {
    number: "07",
    code: "PMI",
    title: "Positive Material Identification",
    description:
      "Identifies material alloy composition to help verify that materials meet specified composition requirements.",
    defects: [
      "Incorrect alloy grade",
      "Material mix-ups",
      "Unexpected alloy composition",
      "Elemental composition deviations",
    ],
  },
];

export default function ConventionalNDTPage() {
  return (
    <main className="min-h-screen bg-[#071321] text-white">
      {/* Hero */}
      <section className="relative flex min-h-[620px] items-center overflow-hidden">
        <Image
          src="/images/ndt-field-inspection.jpeg"
          alt="Non-destructive testing inspection in an industrial environment"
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
                  Inspection & Asset Integrity
                </span>
              </div>

              <h1 className="text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
                Conventional
                <span className="block text-blue-400">
                  Non-Destructive Testing (NDT).
                </span>
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
                Kaotheem Energy Services provides conventional non-destructive
                testing (NDT) services for inspecting welds, materials,
                pipelines and industrial equipment. Our methods help identify
                defects and assess asset condition without damaging the
                components inspected.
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
            <div className="relative aspect-[4/3] overflow-hidden border border-white/10">
              <Image
                src="/images/magnetic-particle-testing.jpg"
                alt="Magnetic particle testing"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                Our Capabilities
              </p>

              <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
                Reliable Inspection for Materials, Welds & Industrial Assets.
              </h2>

              <p className="mt-7 leading-8 text-slate-400">
                Conventional Non-Destructive Testing (NDT) uses established
                inspection methods to examine materials, welds, components and
                structures without causing damage to the items being inspected.
              </p>

              <p className="mt-5 leading-8 text-slate-400">
                Kaotheem Energy Services provides conventional NDT solutions to
                help identify surface and internal discontinuities, evaluate
                material condition and support quality control and industrial
                asset integrity.
              </p>

              <a
                href="/contact"
                className="mt-9 inline-flex items-center gap-3 border-b border-blue-500 pb-3 text-sm font-semibold text-blue-400 transition hover:text-white"
              >
                Discuss Your Inspection Requirements →
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Inspection Methods */}
      <section className="bg-[#071321]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-28">
          <ScrollReveal>
            <div className="mb-16 max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                Conventional NDT Methods
              </p>

              <h2 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">
                Our Inspection
                <span className="block text-blue-400">Techniques.</span>
              </h2>

              <p className="mt-6 leading-8 text-slate-400">
                Our conventional NDT capabilities include the following
                inspection methods.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {methods.map((method) => (
              <ScrollReveal key={method.code}>
                <article className="group h-full border border-white/10 bg-[#0d2034] p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-500/60">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.2em] text-blue-400">
                      METHOD {method.number}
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
                      Detectable Defects & Conditions
                    </h4>

                    <ul className="mt-4 space-y-2">
                      {method.defects.map((defect) => (
                        <li
                          key={defect}
                          className="flex items-start gap-3 text-sm text-slate-400"
                        >
                          <span className="text-blue-400">✓</span>
                          <span>{defect}</span>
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
                NDT Inspection Across Industrial Assets & Equipment.
              </h2>

              <p className="mt-6 leading-8 text-slate-400">
                Our conventional NDT methods support inspection of welds,
                pipelines, storage tanks, pressure-containing components and
                industrial structures. The inspection method is selected
                according to the material, component condition and inspection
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
                "Welds & Welded Joints",
                "Pipelines & Pipework",
                "Storage Tanks",
                "Pressure Vessels",
                "Structural Steel",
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
                  title: "Advanced NDT Services",
                  description:
                    "Specialized inspection technologies for evaluating critical industrial assets.",
                  href: "/services/advanced-ndt",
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
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 py-20 md:flex-row md:items-center lg:px-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-100">
              Need an Inspection?
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Planning an NDT Inspection?
            </h2>

            <p className="mt-4 max-w-2xl leading-8 text-blue-100">
              Talk to Kaotheem Energy Services about your weld, pipeline, tank
              or industrial equipment inspection requirements.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex w-fit items-center gap-3 bg-white px-7 py-4 text-sm font-semibold text-blue-700 transition hover:bg-slate-100"
          >
            Request an Inspection
            <span>→</span>
          </a>
        </div>
      </section>
    </main>
  );
}
