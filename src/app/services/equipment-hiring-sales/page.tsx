
import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "NDT Equipment Hire & Sales in Nigeria | Kaotheem",
  description:
    "Hire or purchase NDT and industrial inspection equipment in Nigeria from Kaotheem Energy Services. Explore ultrasonic, eddy current, PAUT, PEC, LRUT and other inspection equipment.",
  keywords: [
    "NDT equipment hire Nigeria",
    "NDT equipment for sale Nigeria",
    "NDT equipment supplier Nigeria",
    "ultrasonic testing equipment Nigeria",
    "eddy current testing equipment Nigeria",
    "PAUT equipment for hire",
    "PEC inspection equipment",
    "LRUT equipment rental",
    "industrial inspection equipment Nigeria",
  ],
  alternates: {
    canonical: "/services/equipment-hiring-sales",
  },
  openGraph: {
    title: "NDT Equipment Hire & Sales in Nigeria | Kaotheem",
    description:
      "Explore NDT and industrial inspection equipment available for hire and purchase from Kaotheem Energy Services Ltd.",
    url: "/services/equipment-hiring-sales",
    siteName: "Kaotheem Energy Services Ltd",
    type: "website",
  },
};

const equipment = [
  {
    name: "SONOCON BL UT Machine",
    category: "Ultrasonic Testing Equipment",
    description:
      "Ultrasonic testing equipment for non-destructive examination and industrial inspection applications.",
    image: "/images/equipment/sonocon-bl-ut-machine.webp",
    alt: "SONOCON BL ultrasonic testing machine",
  },
  {
    name: "EDDYCON CL",
    category: "Eddy Current Testing Equipment",
    description:
      "Eddy current inspection equipment for non-destructive testing and examination applications.",
    image: "/images/equipment/eddycon-cl.webp",
    alt: "EDDYCON CL eddy current inspection equipment",
  },
  {
    name: "TELETEST FOCUS+",
    category: "Guided Wave / LRUT Equipment",
    description:
      "Guided wave pipeline inspection system for long-range ultrasonic testing applications.",
    image: "/images/equipment/teletest-focus-plus.webp",
    alt: "TELETEST FOCUS+ guided wave inspection system",
  },
  {
    name: "CYGNUS",
    category: "Ultrasonic Thickness Measurement",
    description:
      "Ultrasonic inspection equipment for industrial thickness measurement applications.",
    image: "/images/equipment/cygnus-machine.webp",
    alt: "CYGNUS ultrasonic inspection equipment",
  },
  {
    name: "CYGNUS 4",
    category: "Ultrasonic Thickness Measurement",
    description:
      "Ultrasonic thickness measurement equipment for industrial inspection work.",
    image: "/images/equipment/cygnus-4.webp",
    alt: "CYGNUS 4 ultrasonic thickness gauge",
  },
  {
    name: "THERMOPRO",
    category: "Thermography Equipment",
    description:
      "Thermography equipment for thermal inspection and condition assessment applications.",
    image: "/images/equipment/thermopro.webp",
    alt: "THERMOPRO thermography equipment",
  },
  {
    name: "ECTANE 2",
    category: "Eddy Current Testing Equipment",
    description:
      "Eddy current testing equipment for non-destructive inspection applications.",
    image: "/images/equipment/ectane-2.webp",
    alt: "ECTANE 2 eddy current testing equipment",
  },
  {
    name: "IRIS Inspection Kit",
    category: "Tube Inspection Equipment",
    description:
      "IRIS inspection kit with associated probes, cables and accessories for tube inspection applications.",
    image: "/images/equipment/iris-inspection-kit.webp",
    alt: "IRIS tube inspection kit",
  },
  {
    name: "LYFT-PEC-GDA",
    category: "Pulsed Eddy Current Equipment",
    description:
      "Pulsed eddy current inspection equipment supplied with associated PEC probes and encoder.",
    image: "/images/equipment/lyft-pec-gda.webp",
    alt: "LYFT-PEC-GDA pulsed eddy current equipment",
  },
  {
    name: "TOUGHPIX DIGITHERM",
    category: "Thermal Imaging Equipment",
    description:
      "Industrial thermal imaging camera for inspection and thermal assessment applications.",
    image: "/images/equipment/toughpix-digitherm.webp",
    alt: "TOUGHPIX DIGITHERM thermal imaging camera",
  },
  {
    name: "CYGNUS M5-SG",
    category: "Ultrasonic Thickness Measurement",
    description:
      "Ultrasonic inspection equipment for industrial thickness measurement applications.",
    image: "/images/equipment/cygnus-m5-sg.webp",
    alt: "CYGNUS M5-SG ultrasonic inspection equipment",
  },
  {
    name: "OLYMPUS 38DL",
    category: "Ultrasonic Thickness Measurement",
    description:
      "Ultrasonic thickness measurement equipment for industrial inspection applications.",
    image: "/images/equipment/olympus-38dl.webp",
    alt: "OLYMPUS 38DL ultrasonic thickness gauge",
  },
  {
    name: "NOVASCAN",
    category: "Phased Array Ultrasonic Testing",
    description:
      "PAUT inspection equipment for advanced ultrasonic testing applications.",
    image: "/images/equipment/novascan-paut.webp",
    alt: "NOVASCAN phased array ultrasonic testing equipment",
  },
  {
    name: "HYDROFORM SCANNER",
    category: "Inspection Scanner",
    description:
      "Inspection scanning equipment for specialised non-destructive testing applications.",
    image: "/images/equipment/hydroform-scanner.webp",
    alt: "HYDROFORM inspection scanner",
  },
];

const faqs = [
  {
    question: "Does Kaotheem offer NDT equipment for hire and purchase?",
    answer:
      "Yes. Kaotheem Energy Services offers the listed NDT and inspection equipment for both hiring and purchase. Contact our team to discuss your requirements, availability and pricing.",
  },
  {
    question: "What types of NDT equipment are available?",
    answer:
      "Our equipment catalogue includes ultrasonic testing, eddy current testing, guided wave inspection, pulsed eddy current, tube inspection, thermography and other inspection equipment.",
  },
  {
    question: "Can I hire equipment for a specific inspection project?",
    answer:
      "Yes. You can contact us with your project requirements and the equipment you need. Our team can discuss the available options and hiring arrangements.",
  },
  {
  question: "Can I request equipment that is not listed in the catalogue?",
  answer:
    "Yes. You can use our Request Equipment section to enquire about NDT or industrial inspection equipment not currently listed on our website. Send us your requirements and our team will review your request and discuss possible supply options.",
},
  {
    question: "Can I request equipment specifications and pricing?",
    answer:
      "Yes. Send an enquiry with the equipment name and your requirements. Our team will respond with relevant equipment information, availability and commercial details.",
  },
  {
    question: "How do I enquire about NDT equipment?",
    answer:
      "Select the Hire or Purchase option on the equipment card you are interested in. This opens an email enquiry addressed to info@kaotheem.com.",
  },
];

function getEnquiryLink(
  equipmentName: string,
  enquiryType: "Hire" | "Purchase",
) {
  const subject = `${enquiryType} Enquiry - ${equipmentName}`;

  const body = [
    "Hello Kaotheem Energy Services,",
    "",
    `I am interested in ${enquiryType === "Hire" ? "hiring" : "purchasing"} the following equipment: ${equipmentName}.`,
    "",
    "Please provide availability, pricing and further details.",
    "",
    "Thank you.",
  ].join("\n");

  return `mailto:info@kaotheem.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function EquipmentHiringSalesPage() {
  return (
    <main className="min-h-screen bg-[#071321] text-white">
      {/* HERO */}
      <section className="relative flex min-h-[800px] items-center overflow-hidden bg-[#071321]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("/images/services/ndt-equipment-inspection.webp")',
          }}
          role="img"
          aria-label="Industrial non-destructive testing equipment"
        />

        <div className="absolute inset-0 bg-[#061321]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061321] via-[#061321]/75 to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-32 lg:px-10">
          <ScrollReveal direction="left">
            <div className="max-w-3xl">
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-10 bg-blue-500" />
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                  Equipment Solutions
                </span>
              </div>

              <h1 className="text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
                NDT Equipment
                <span className="block text-blue-400">
                  Hire & Sales
                </span>
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
                Access non-destructive testing and industrial inspection
                equipment through Kaotheem Energy Services. We provide
                equipment for hire and purchase to support inspection,
                maintenance and asset integrity operations in Nigeria.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#equipment"
                  className="bg-blue-600 px-7 py-4 text-sm font-semibold transition hover:bg-blue-500"
                >
                  Explore Equipment →
                </a>

                <a
                  href="mailto:info@kaotheem.com?subject=NDT%20Equipment%20Enquiry"
                  className="border border-white/30 px-7 py-4 text-sm font-semibold transition hover:border-blue-400 hover:text-blue-400"
                >
                  Make an Enquiry
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="bg-[#0a1929]">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-2 lg:items-center lg:px-10 lg:py-28">
          <ScrollReveal direction="left">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                NDT Equipment Solutions
              </p>

              <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
                Industrial Inspection Equipment for Hire and Purchase.
              </h2>

              <p className="mt-7 leading-8 text-slate-400">
                Kaotheem Energy Services provides access to non-destructive
                testing equipment for inspection contractors, engineering
                companies and industrial operators in Nigeria.
              </p>

              <p className="mt-7 leading-8 text-slate-400">
                Our equipment catalogue covers ultrasonic testing, eddy
                current testing, guided wave inspection, pulsed eddy current,
                tube inspection and other industrial inspection applications.
              </p>

              <p className="mt-7 leading-8 text-slate-400">
                Equipment is available for both hiring and purchase. Contact
                our team with your inspection requirements to discuss
                equipment availability and commercial terms.
              </p>

              <a
                href="mailto:info@kaotheem.com?subject=Equipment%20Requirements%20Enquiry"
                className="mt-9 inline-flex items-center gap-3 border-b border-blue-500 pb-3 text-sm font-semibold text-blue-400 transition hover:text-white"
              >
                Discuss Your Requirements →
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div
              className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border border-white/10 bg-[#0d2034] bg-cover bg-center"
              style={{
                backgroundImage:
                  'url("/images/services/ndt-equipment-catalogue.webp")',
              }}
              role="img"
              aria-label="NDT equipment catalogue"
            >
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* EQUIPMENT CATALOGUE */}
      <section id="equipment" className="bg-[#071321]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-28">
          <ScrollReveal>
            <div className="mb-16 max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                Our Equipment Catalogue
              </p>

              <h2 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">
                NDT & Inspection Equipment.
              </h2>

              <p className="mt-6 leading-8 text-slate-400">
                Explore our range of non-destructive testing and industrial
                inspection equipment available for hire and purchase. Contact
                us for equipment details, availability and pricing.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {equipment.map((item, index) => (
              <ScrollReveal key={item.name}>
                <article className="group h-full border border-white/10 bg-[#0d2034] transition duration-300 hover:-translate-y-1 hover:border-blue-500/60">
                  {/* IMAGE AREA */}
                  <div
                    className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border-b border-white/10 bg-[#10243a] bg-cover bg-center"
                    style={{
                      backgroundImage: `url("${item.image}")`,
                    }}
                    role="img"
                    aria-label={item.alt}
                  >
                    <span className="bg-[#071321]/80 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-blue-300">
                      Equipment Image
                    </span>
                  </div>

                  {/* DETAILS */}
                  <div className="p-8">
                    <span className="text-xs font-semibold tracking-[0.2em] text-blue-400">
                      EQUIPMENT {String(index + 1).padStart(2, "0")}
                    </span>

                    <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {item.category}
                    </p>

                    <h3 className="mt-3 text-xl font-bold text-white">
                      {item.name}
                    </h3>

                    <p className="mt-5 min-h-[84px] text-sm leading-7 text-slate-400">
                      {item.description}
                    </p>

                    <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/10 pt-6">
                      <a
                        href={getEnquiryLink(item.name, "Hire")}
                        className="bg-blue-600 px-4 py-4 text-center text-sm font-semibold text-white transition hover:bg-blue-500"
                      >
                        Hire Equipment →
                      </a>

                      <a
                        href={getEnquiryLink(item.name, "Purchase")}
                        className="border border-white/20 px-4 py-4 text-center text-sm font-semibold text-white transition hover:border-blue-400 hover:text-blue-400"
                      >
                        Purchase →
                      </a>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      
{/* REQUEST EQUIPMENT NOT LISTED */}
<section className="border-y border-white/10 bg-[#0a1929]">
  <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2 lg:items-center lg:px-10">
    <ScrollReveal direction="left">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
          Special Equipment Requests
        </p>

        <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
          Can't Find the Equipment You Need?
        </h2>

        <p className="mt-6 leading-8 text-slate-400">
          Looking for specialised NDT or industrial inspection equipment
          that is not listed in our catalogue? Send us your requirements.
          Our team will review your request and discuss the available
          options for your project.
        </p>

        <a
          href={`mailto:info@kaotheem.com?subject=${encodeURIComponent(
            "Request for Equipment Not Listed on Website"
          )}&body=${encodeURIComponent(
            `Hello Kaotheem Energy Services,

I would like to enquire about equipment that is not currently listed on your website.

Equipment name/type:
Inspection method or application:
Enquiry type (Hire or Purchase):
Project location:
Required date:
Additional requirements:

Please let me know how you can assist.

Thank you.`
          )}`}
          className="mt-9 inline-flex items-center gap-3 bg-blue-600 px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-500"
        >
          Request Equipment
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </ScrollReveal>

    <ScrollReveal direction="right">
      <div className="border border-white/10 bg-[#0d2034] p-8 sm:p-10">
        <h3 className="text-xl font-bold text-white">
          What Can You Request?
        </h3>

        <p className="mt-4 text-sm leading-7 text-slate-400">
          Tell us what your inspection project requires. You can enquire
          about:
        </p>

        <ul className="mt-7 space-y-5">
          {[
            "Specialised NDT equipment",
            "Advanced inspection systems",
            "Ultrasonic and eddy current equipment",
            "Inspection probes and accessories",
            "Equipment for specific project requirements",
          ].map((item, index) => (
            <li key={item} className="flex items-start gap-4">
              <span className="mt-1 text-sm font-semibold text-blue-400">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-sm leading-6 text-slate-300">
                {item}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-8 border-t border-white/10 pt-6">
          <p className="text-sm leading-7 text-slate-400">
            Our team will review your requirements and advise on
            possible supply, hiring or purchasing arrangements.
          </p>
        </div>
      </div>
    </ScrollReveal>
  </div>
</section>


      {/* FAQ */}
      <section className="border-y border-white/10 bg-[#0a1929]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <ScrollReveal>
            <div className="mb-12 max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                FAQs
              </p>

              <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
                Frequently Asked Questions.
              </h2>

              <p className="mt-5 leading-8 text-slate-400">
                Find answers to common questions about NDT equipment hiring,
                purchasing and enquiries.
              </p>
            </div>
          </ScrollReveal>

          <div className="max-w-4xl space-y-4">
            {faqs.map((faq) => (
              <ScrollReveal key={faq.question}>
                <details className="group border border-white/10 bg-[#0d2034]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-6 font-semibold text-white">
                    <span>{faq.question}</span>
                    <span className="text-xl text-blue-400 transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <div className="border-t border-white/10 px-6 py-5">
                    <p className="text-sm leading-7 text-slate-400">
                      {faq.answer}
                    </p>
                  </div>
                </details>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED SERVICES */}
      <section className="bg-[#071321]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <ScrollReveal>
            <div className="mb-12 max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
                Explore More
              </p>

              <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
                Related NDT & Inspection Services.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
                Explore the inspection services supported by our range of
                non-destructive testing equipment.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-5 md:grid-cols-2">
            {[
              {
                title: "Conventional NDT",
                description:
                  "Explore conventional non-destructive testing methods including ultrasonic, magnetic particle and penetrant testing.",
                href: "/services/conventional-ndt",
              },
              {
                title: "Advanced NDT",
                description:
                  "Learn about advanced inspection techniques including PAUT, TOFD, PEC and guided wave testing.",
                href: "/services/advanced-ndt",
              },
              {
                title: "Asset Integrity",
                description:
                  "Discover inspection and condition assessment services for industrial assets and equipment.",
                href: "/services/asset-integrity",
              },
            ].map((link) => (
              <ScrollReveal key={link.href}>
                <div className="flex h-full flex-col justify-between border border-white/10 bg-[#0d2034] p-8 transition hover:border-blue-500/60 md:flex-row md:items-center md:gap-8">
                  <div>
                    <h3 className="text-xl font-bold">{link.title}</h3>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
                      {link.description}
                    </p>
                  </div>

                  <Link
                    href={link.href}
                    className="mt-6 inline-flex shrink-0 text-sm font-semibold text-blue-400 transition hover:text-white md:mt-0"
                  >
                    Explore Service →
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-blue-600">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 py-16 md:flex-row md:items-center lg:px-10">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Looking for NDT Equipment?
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-blue-100">
              Contact Kaotheem Energy Services for equipment hiring,
              purchasing enquiries and information about our inspection
              equipment catalogue.
            </p>
          </div>

          <a
            href="mailto:info@kaotheem.com?subject=NDT%20Equipment%20Enquiry"
            className="inline-flex shrink-0 items-center justify-center bg-[#071321] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#10243a]"
          >
            Contact Our Team →
          </a>
        </div>
      </section>
    </main>
  );
}
