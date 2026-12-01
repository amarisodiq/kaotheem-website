import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { productGroups } from "@/data/products";

export const instant = false;

const productImages: Record<string, string> = {
  "FLUXO 2": "/images/products/fluxo-2.jpg",
  "FLUXO 3": "/images/products/fluxo-3.jpg",
  "FLUXO 4": "/images/products/fluxo-4.jpg",
  "FLUXO 5": "/images/products/fluxo-5.jpg",
  "FLUXO 6": "/images/products/fluxo-6.jpg",
  "FLUXO 6D": "/images/products/fluxo-6d.jpg",
  "FLUXO 7": "/images/products/fluxo-7.jpg",
  "FLUXO 9": "/images/products/fluxo-9.jpg",
  "FLUXO 11": "/images/products/fluxo-11.jpg",
  "FLUXO 12": "/images/products/fluxo-12.jpg",
  "FLUXO 13": "/images/products/fluxo-13.jpg",
  "FLUXO 15": "/images/products/fluxo-15.jpg",
  "FLUXO 22D": "/images/products/fluxo-22d.jpg",
  "FLUXO P125": "/images/products/fluxo-p125.jpg",
  "FLUXO P139": "/images/products/fluxo-p139.jpg",
  "FLUXO R175": "/images/products/fluxo-r175.jpg",
  "FLUXO P172": "/images/products/fluxo-p172.jpg",
  "FLUXO PHT": "/images/products/fluxo-pht.jpg",
  "FLUXO P500": "/images/products/fluxo-p500.jpg",
  "FLUXO P501": "/images/products/fluxo-p501.jpg",
  "FLUXO P502": "/images/products/fluxo-p502.jpg",
  "FLUXO P502-AF": "/images/products/fluxo-p502-af.jpg",
  "FLUXO R180": "/images/products/fluxo-r180.jpg",
  "FLUXO 8701": "/images/products/fluxo-8701.jpg",
  "FLUXO 8702": "/images/products/fluxo-8702.jpg",
  "FLUXO 8703": "/images/products/fluxo-8703.jpg",
  "FLUXO FS015": "/images/products/fluxo-fs015.jpg",
  "FLUXO FT931": "/images/products/fluxo-ft931.jpg",
  "FLUXO FT959": "/images/products/fluxo-ft959.jpg",
  "FLUXO N150": "/images/products/fluxo-n150.jpg",
  "FLUXO S190": "/images/products/fluxo-s190.jpg",
  "FLUXO N130": "/images/products/fluxo-n130.jpg",
  "FLUXO 302": "/images/products/fluxo-302.jpg",
  "FLUXO 307": "/images/products/fluxo-307.jpg",
  "FLUXO 215": "/images/products/fluxo-215.jpg",
  "FLUXO L": "/images/products/fluxo-l.jpg",
  "FLUXO RD1": "/images/products/fluxo-rd1.jpg",
  "FLUXO RHT": "/images/products/fluxo-rht.jpg",
  "FLUXO NHT": "/images/products/fluxo-nht.jpg",
  "FLUXO US-1": "/images/products/fluxo-us-1.jpg",
  "FLUXO US-3 And FLUXO US-9": "/images/products/fluxo-us3-us9.jpg",
  "FLUXO US-90": "/images/products/fluxo-us-90.jpg",
};

const productDetails: Record<
  string,
  {
    description: React.ReactNode;
    features: string[];
    packaging?: string[];
    conformity?: string[];
    typicalUse?: string[];
  }
> = {
  "FLUXO 2": {
    description: (
      <>
        <p>
          FLUXO 2 is a strippable white contrast paint developed for Magnetic
          Particle Inspection (MPI). It is formulated with solvents, white
          pigments, resin and additives.
        </p>
        <p className="mt-4">
          The coating can be easily removed by peeling and brushing. It provides
          a fast-drying, high-contrast background during inspection.
        </p>
      </>
    ),
    features: [
      "Strippable coating for easy removal by peeling and brushing",
      "Fast drying",
      "High-contrast white background",
    ],
    typicalUse: ["Processing temperature: 0°C to 50°C"],
  },
  "FLUXO 3": {
    description: (
      <>
        <p>
          FLUXO 3 is an oil-based magnetic particle suspension formulated for
          visible, non-fluorescent magnetic particle inspection. It helps reveal
          fine and medium-sized surface and near-surface discontinuities through
          the movement and accumulation of black magnetic particles.
        </p>

        <p className="mt-4">
          Its fine particle composition supports effective mobility and
          distribution, helping produce clear and well-defined inspection
          indications.
        </p>
      </>
    ),

    features: [
      "Low-odour formulation",
      "Excellent particle mobility",
      "Superior surface wetting",
      "Optimised and stable settlement volume",
    ],

    packaging: ["Aerosol cans: 500mL"],

    conformity: [
      "AMS 3041 (Drum)",
      "AMS 3043 (Aerosol)",
      "ISO 9934-2",
      "ASTM E1444",
      "ASTM E709",
      "ASME Boiler and Pressure Vessel Code – Section V",
      "Low in sulphur and halogens",
      "PMUC / EDF",
    ],
  },
  "FLUXO 4": {
    description: (
      <>
        <p>
          FLUXO 4 is a white contrast coating developed for colour contrast
          magnetic particle inspection. Its opaque white finish provides a clear
          background that makes black and red magnetic particle indications
          easier to distinguish during inspection.
        </p>

        <p className="mt-4">
          The quick-drying formulation and strong surface adhesion support
          efficient inspection processes across industrial applications.
        </p>
      </>
    ),

    features: [
      "Bright white finish",
      "Quick-drying formulation",
      "Strong adhesion to surfaces",
    ],

    packaging: ["Aerosol cans: 400mL", "Drums: 5kg"],

    conformity: [
      "ISO 9934-2",
      "Low in sulphur and halogens",
      "RCC-M",
      "AMS",
      "ASME Boiler and Pressure Vessel Code – Section V",
    ],
  },
  "FLUXO 5": {
    description: (
      <>
        <p>
          FLUXO 5 is a dedicated remover developed to eliminate white contrast
          paint after Magnetic Particle Inspection. It can also serve as a
          multi-purpose cleaner for Magnetic Particle Inspection and Penetrant
          Testing applications.
        </p>
        <p className="mt-4">
          Compared with FLUXO S190, it provides stronger cleaning action, making
          it suitable for removing more persistent inspection residues.
        </p>
      </>
    ),

    features: [
      "Effectively removes white contrast paint",
      "Acetone-free formulation",
      "Fast-drying action",
      "Suitable for MPI and PT cleaning applications",
    ],

    packaging: ["500 mL aerosol can", "5 L drum"],

    conformity: [
      "ISO 9934-2",
      "ASME Boiler and Pressure Vessel Code – Section V",
      "Low sulphur and halogen content",
      "PMUC / EDF",
    ],
  },
  "FLUXO 6": {
    description: (
      <>
        <p>
          FLUXO 6 is a ready-to-use liquid suspension developed for fluorescent
          Magnetic Particle Inspection (MPI). It produces clear, bright
          fluorescent indications with a low background fluorescence, supporting
          reliable inspection results.
        </p>
        <p className="mt-4">
          Its low sulphur and halogen content makes it suitable for applications
          within the nuclear industry, subject to the applicable inspection
          requirements.
        </p>
      </>
    ),

    features: [
      "Odourless formulation",
      "Excellent magnetic particle mobility",
      "Superior surface wetting",
      "High suspension stability",
      "Bright fluorescent indications",
      "Low fluorescent background",
    ],

    packaging: ["500 mL aerosol can", "10 L drum"],

    conformity: [
      "AMS 3044 (drum) and AMS 3045 (aerosol)",
      "ISO 9934-2",
      "ASTM E1444 / ASTM E709",
      "ASME Boiler and Pressure Vessel Code – Section V",
      "SAFRAN IN 5300",
      "Low sulphur and halogen content",
      "PMUC / EDF",
    ],
  },
  "FLUXO 6D": {
    description: (
      <>
        <p>
          FLUXO 6D Type 1 is a ready-to-use liquid suspension developed for
          fluorescent Magnetic Particle Inspection (MPI). It conforms to AMS
          3044 and AMS 2641 Type 1 requirements and is intended for applications
          in the aerospace industry.
        </p>
      </>
    ),

    features: [
      "Odourless formulation",
      "Excellent magnetic particle mobility",
      "Superior wetting properties",
      "Flash point above 100°C",
      "High suspension stability",
    ],

    packaging: ["10 L drum"],

    conformity: [
      "AMS 3044",
      "AMS 2641 Type 1",
      "ISO 9934-2",
      "ASTM E1444 / ASTM E709",
      "ASME Boiler and Pressure Vessel Code – Section V",
      "SAFRAN IN 5300",
    ],
  },
  "FLUXO 7": {
    description: (
      <>
        <p>
          FLUXO 7 is a white contrast paint designed to create a bright,
          high-opacity background for visible Magnetic Particle Inspection
          (MPI). It improves contrast between the inspection surface and
          magnetic particle indications, supporting defect detection.
        </p>
        <p className="mt-4">
          Its optimized formulation provides greater opacity than FLUXO 4 and is
          acetone-free.
        </p>
      </>
    ),

    features: [
      "Bright white colour",
      "Fast-drying formulation",
      "High-opacity background",
      "Acetone-free formulation",
      "Higher opacity than FLUXO 4",
    ],

    packaging: ["500 mL aerosol can"],

    conformity: [
      "ISO 9934-2",
      "ASME Boiler and Pressure Vessel Code – Section V",
      "Low sulphur and halogen content",
      "PMUC / EDF",
    ],
  },
  "FLUXO 9": {
    description: (
      <>
        <p>
          FLUXO 9 is a fluorescent magnetic particle powder formulated for
          water-based Magnetic Particle Inspection (MPI). It contains
          anticorrosion, anti-foaming and wetting agents, eliminating the need
          for additional bath additives.
        </p>
        <p className="mt-4">
          It is intended for applications requiring a high level of
          anticorrosion protection.
        </p>
      </>
    ),

    features: [
      "Clear indications under UV light",
      "Superior wetting properties",
      "Excellent magnetic particle mobility",
      "High-level anticorrosion protection",
      "Contains anti-foaming and wetting agents",
      "No additional bath additives required",
    ],

    typicalUse: ["Dilution: 10 g/L in water"],

    packaging: ["1 kg container", "5 kg container"],
  },
  "FLUXO 11": {
    description: (
      <>
        <p>
          FLUXO 11 is a fluorescent magnetic particle powder formulated for use
          in water-based Magnetic Particle Inspection (MPI). It contains
          anticorrosion, anti-foaming and wetting agents, eliminating the need
          for additional bath additives.
        </p>
        <p className="mt-4">
          It is intended for applications requiring a standard level of
          anticorrosion protection.
        </p>
      </>
    ),

    features: [
      "Clear indications under UV light",
      "Superior wetting properties",
      "Excellent magnetic particle mobility",
      "Contains anticorrosion and anti-foaming agents",
      "No additional bath additives required",
    ],

    typicalUse: ["Dilution: 0.8 g/L in petroleum distillates"],

    packaging: ["1 kg container"],
  },
  "FLUXO 12": {
    description: (
      <>
        <p>
          FLUXO 12 is a high-sensitivity black magnetic particle powder
          developed for visible Magnetic Particle Testing (MPT) using water as
          the carrier medium. Its formulation includes anticorrosion,
          anti-foaming and wetting agents, removing the need for additional bath
          additives.
        </p>
      </>
    ),

    features: [
      "Clear indications under visible light",
      "Superior wetting properties",
      "Excellent magnetic particle mobility",
      "High-level anticorrosion protection",
      "Contains anti-foaming and wetting agents",
      "No additional bath additives required",
    ],

    typicalUse: ["Dilution: 20 g/L in water"],

    packaging: ["1 kg container", "5 kg container"],
  },
  "FLUXO 13": {
    description: (
      <>
        <p>
          FLUXO 13 is a grey magnetic powder designed for dry-method Magnetic
          Particle Inspection. Its grey colour provides strong contrast on the
          inspected part.
        </p>
      </>
    ),
    features: [
      "Optimal combination of particle shape and size",
      "High magnetic properties",
      "Strong contrast on the inspected part",
    ],
    typicalUse: ["Ready to use"],
    packaging: ["2 kg container"],
  },
  "FLUXO 15": {
    description: (
      <>
        <p>
          FLUXO 15 is a highly sensitive magnetic powder formulated for visible
          Magnetic Particle Testing (MPT). It is designed for use in petroleum
          distillates.
        </p>
      </>
    ),
    features: ["Clear indications under visible light", "Low background"],
    typicalUse: ["Dilution: 8 g/L in petroleum distillates"],
    packaging: ["1 kg container"],
  },
  "FLUXO P125": {
    description: (
      <>
        <p>
          FLUXO P125 is a red dye penetrant formulated for identifying
          surface-breaking defects in industrial components. It is suitable for
          a straightforward three-stage penetrant inspection process. Its
          visible red indications help inspectors distinguish defects against
          the component surface, while its easy removal helps reduce residual
          background staining.
        </p>

        <p className="mt-4">
          The product is designed for processing temperatures between 10°C and
          50°C and can also be used in applications below 10°C.
        </p>
      </>
    ),
    features: [
      "Excellent washability",
      "Low background staining",
      "Suitable for components with rough surfaces",
      "Low viscosity",
    ],
    packaging: ["Aerosol cans: 400mL", "Drums: 1L, 5L, 10L and 200L"],

    conformity: [
      "ISO 3452 – Sensitivity Level 2",
      "ISO 3452-6 – Low Temperature",
      "ASTM E1417",
      "ASTM E165",
      "RCC-M Code",
      "ASME Boiler and Pressure Vessel Code – Section V",
      "Low in sulphur and halogens",
      "PMUC / EDF",
    ],
  },
  "FLUXO P500": {
    description: (
      <>
        <p>
          FLUXO P500 is a water-based fluorescent penetrant developed for
          penetrant testing applications. It has a sensitivity classification of
          Level 1/2, making it suitable for inspection processes requiring this
          sensitivity range.
        </p>
      </>
    ),

    features: [
      "Water-based fluorescent penetrant",
      "Sensitivity Level 1/2",
      "Processing temperature: 0°C to 50°C",
    ],

    packaging: ["10 L container", "200 L drum"],
  },
  "FLUXO P501": {
    description: (
      <>
        <p>
          FLUXO P501 is a water-washable and solvent-removable fluorescent
          penetrant developed for inspecting parts with rough surfaces, commonly
          found in automotive applications.
        </p>
        <p className="mt-4">
          It has self-developing properties, meaning a separate developer may
          not be necessary, depending on the application.
        </p>
      </>
    ),
    features: [
      "Excellent washability",
      "Low fluorescence background",
      "Free from petroleum distillates",
      "Biodegradable",
      "Not flammable, odourless and non-toxic, as stated by the manufacturer",
      "Helps reduce environmental footprint and wastewater pollutants",
      "Low Chemical Oxygen Demand (COD) levels",
    ],
    packaging: ["10 L drum", "200 L drum", "1000 L container"],
    conformity: ["ISO 3452 – Sensitivity Level 1", "ASTM E1417", "ASTM E165"],
  },
  "FLUXO P502": {
    description: (
      <>
        <p>
          FLUXO P502 is a water-washable and solvent-removable fluorescent
          penetrant developed for inspecting rough surfaces commonly found in
          automotive components, with higher sensitivity.
        </p>
        <p className="mt-4">
          It has self-developing properties, meaning a separate developer may
          not be necessary, depending on the application.
        </p>
      </>
    ),
    features: [
      "Excellent washability",
      "Low fluorescence background",
      "Free from petroleum distillates",
      "Biodegradable",
      "Not flammable, odourless and non-toxic, as stated by the manufacturer",
      "Helps reduce environmental footprint and wastewater pollutants",
      "Low Chemical Oxygen Demand (COD) levels",
    ],
    packaging: ["10 L drum", "25 L drum", "200 L drum", "1000 L container"],
    conformity: ["ISO 3452 – Sensitivity Level 2", "ASTM E1417", "ASTM E165"],
  },
  "FLUXO P502-AF": {
    description: (
      <>
        <p>
          FLUXO P502-AF is a water-based fluorescent penetrant developed for
          Type 1 penetrant testing at Sensitivity Level 2. It is specially
          formulated for inspection installations using pneumatic or
          electrostatic spraying.
        </p>

        <p className="mt-4">
          Its active anti-foaming agent helps prevent foam formation during
          application. The product produces bright, sharp fluorescent
          indications with a low background fluorescence and can be used without
          a separate developer.
        </p>
      </>
    ),

    features: [
      "Sensitivity Level 2",
      "Active anti-foaming agent",
      "Bright and sharp fluorescent indications",
      "Low fluorescent background",
      "Excellent product stability",
      "Self-developing properties",
      "Biodegradable formulation",
      "Non-flammable and odourless, as stated by the manufacturer",
    ],

    typicalUse: [
      "Processing temperature: 0°C to 50°C",
      "Minimum penetration time: 10 minutes",
      "Can be used pure or diluted with water up to 50%",
      "Removal with water or FLUXO S190",
      "Inspection under UV-A light",
    ],

    packaging: ["200 L drum", "1,000 L container"],

    conformity: [
      "EN ISO 3452-2 – Sensitivity Level 2",
      "ASTM E1417",
      "ASTM E165",
      "RCC-M Code",
      "ASME Boiler and Pressure Vessel Code, Section V",
    ],
  },
  "FLUXO 22D": {
    description: (
      <>
        <p>
          FLUXO 22D is a fluorescent magnetic powder developed for Magnetic
          Particle Inspection (MPI). It is designed for detecting fine surface
          and near-surface discontinuities in ferromagnetic components.
        </p>

        <p className="mt-4">
          When mixed with FLUXO FS015 carrier fluid and applied during
          magnetisation, it produces yellow-green fluorescent indications under
          UV light.
        </p>
      </>
    ),

    features: [
      "Fluorescent orange powder",
      "Yellow-green indications under UV light",
      "Low fluorescence background",
      "Particle size approximately 5–10 µm",
      "Stable mechanical properties",
    ],

    typicalUse: [
      "Dilution: 0.8–1 g/L in FLUXO FS015",
      "Processing temperature: 0°C to 50°C",
      "Apply by spraying during magnetisation",
    ],

    packaging: ["1 kg container"],

    conformity: [
      "EN ISO 9934-2",
      "AMS 3044",
      "ASTM E1444",
      "ASTM E709",
      "ASME Boiler and Pressure Vessel Code, Section V",
      "RCC-M Code",
      "SAFRAN IN-5300",
      "SAFRAN DMR70-520",
      "AIRBUS AITM6-2001",
    ],
  },
  "FLUXO 302": {
    description: (
      <>
        <p>
          FLUXO 302 is a highly sensitive, water-based fluorescent concentrate
          developed for Magnetic Particle Inspection (MPI). It contains
          anticorrosive, anti-foaming and wetting agents, eliminating the need
          for additional bath additives.
        </p>
        <p className="mt-4">
          It is used where a medium level of anticorrosive protection is
          required.
        </p>
      </>
    ),
    features: [
      "Clear indications under UV light",
      "Contains anticorrosive, anti-foaming and wetting agents",
      "No additional bath additives required",
      "Excellent particle mobility",
      "Classified by the manufacturer as a non-dangerous and non-flammable product",
    ],
    typicalUse: ["Dilution: 10 g/L in water"],
    packaging: ["5 L container"],
  },
  "FLUXO US-1": {
    description: (
      <>
        <p>
          FLUXO US-1 is an ultrasonic couplant supplied in powder form. Its
          formulation contains an anticorrosive agent and yellow dye.
        </p>
      </>
    ),
    features: [
      "Easy to mix with water",
      "Can be removed with water, cloths or solvent",
      "Contains an anticorrosive agent and yellow dye",
    ],
    typicalUse: ["Dilution: 40 g/L in water"],
    packaging: ["1 kg"],
  },
  "FLUXO RD1": {
    description: (
      <>
        <p>
          FLUXO RD1 is a free-flowing white powder used as a high-sensitivity
          dry powder developer for fluorescent penetrant inspection. It is
          supplied ready to use.
        </p>
        <p className="mt-4">
          It forms a thin film on inspected parts, enhancing the visibility of
          indications from fine and ultra-fine discontinuities.
        </p>
      </>
    ),
    features: [
      "Thin developer coverage",
      "Classified by the manufacturer as a non-dangerous product",
    ],
    typicalUse: ["Ready to use"],
    packaging: ["1 kg container"],
    conformity: [
      "ISO 3452 – Form a",
      "ASTM E1417",
      "ASTM E165",
      "RCC-M Code / ASME",
      "Low sulphur and halogens",
    ],
  },
  "FLUXO NHT": {
    description: (
      <>
        <p>
          FLUXO NHT is a solvent-based cleaner designed for surface preparation
          before non-destructive testing (NDT). It can also be used to remove
          excess penetrant from the surface of inspected components.
        </p>
        <p className="mt-4">
          Developed for high-temperature applications, FLUXO NHT is suitable for
          use within a temperature range of 50°C to 200°C.
        </p>
      </>
    ),

    features: [
      "Stable performance at high temperatures",
      "Suitable for pre-cleaning before NDT",
      "Removes excess surface penetrant",
      "Operating temperature range: 50°C to 200°C",
    ],

    packaging: ["300 mL aerosol can"],

    conformity: [
      "ISO 3452",
      "ISO 3452-5 – High-Temperature Testing",
      "Low sulphur and halogen content",
    ],
  },
  "FLUXO RHT": {
    description: (
      <>
        <p>
          FLUXO RHT is a non-aqueous developer formulated to produce an opaque
          white background for both fluorescent and visible penetrant testing.
        </p>
        <p className="mt-4">
          It is specifically developed for high-temperature inspection
          applications within a temperature range of 50°C to 200°C.
        </p>
      </>
    ),

    features: [
      "Stable performance at high temperatures",
      "Produces an opaque white background",
      "Suitable for fluorescent and visible penetrant testing",
      "Operating temperature range: 50°C to 200°C",
    ],

    packaging: ["300 mL aerosol can"],

    conformity: [
      "ISO 3452 – Form e",
      "ISO 3452-5 – High-Temperature Testing",
      "Low sulphur and halogen content",
    ],
  },
  "FLUXO L": {
    description: (
      <>
        <p>
          FLUXO L is a highly sensitive fluorescent magnetic particle powder
          formulated for use with petroleum distillates. It is designed to
          detect very fine discontinuities in critical components and inspection
          applications.
        </p>
        <p className="mt-4">The product conforms to AMS 3044.</p>
      </>
    ),

    features: [
      "Clear indications under UV light",
      "Superior wetting properties",
      "Excellent magnetic particle mobility",
      "High sensitivity for detecting fine discontinuities",
    ],

    typicalUse: ["Dilution: 0.8 g/L in petroleum distillates"],

    packaging: ["1 kg container"],

    conformity: ["AMS 3044"],
  },
  "FLUXO PHT": {
    description: (
      <>
        <p>
          FLUXO PHT is a high-sensitivity red dye penetrant designed to detect
          surface defects and cracks in non-porous materials.
        </p>
        <p className="mt-4">
          It is formulated for high-temperature inspection applications and can
          be used within a temperature range of 50°C to 200°C.
        </p>
      </>
    ),

    features: [
      "Stable performance at high temperatures",
      "High-sensitivity red dye penetrant",
      "Suitable for temperatures from 50°C to 200°C",
    ],

    packaging: ["300 mL aerosol can"],

    conformity: [
      "ISO 3452 – Sensitivity Level 2",
      "ISO 3452-5 – High-Temperature Testing",
      "Low sulphur and halogen content",
    ],
  },
  "FLUXO P139": {
    description: (
      <>
        <p>
          FLUXO P139 is a red dye penetrant designed for water-washable and
          solvent-removable inspection processes. Its formulation helps maintain
          penetrant coverage during washing while providing effective surface
          wetting and visible red indications for identifying surface
          discontinuities.
        </p>

        <p className="mt-4">
          It is particularly suitable for components with smoother surface
          finishes. The recommended processing temperature ranges from 10°C to
          50°C, with additional suitability for applications below 10°C.
        </p>
      </>
    ),

    features: [
      "High resistance to overwashing",
      "Effective surface wetting",
      "Suitable for components with low surface roughness",
      "Low viscosity",
      "Type II – Sensitivity Level 2",
      "Water-washable and solvent-removable",
    ],

    packaging: ["Aerosol cans: 500mL", "Drums: 5L and 200L"],

    conformity: [
      "ISO 3452 – Sensitivity Level 2",
      "ISO 3452-6 – Low Temperature",
      "ISO 3452-2",
      "ASTM E1417",
      "ASTM E165",
      "RCC-M Code",
      "ASME Boiler and Pressure Vessel Code – Section V",
      "QPL AMS 2644",
      "Low in sulphur and halogens",
      "PMUC / EDF",
    ],
  },
  "FLUXO N130": {
    description: (
      <>
        <p>
          FLUXO N130 is a versatile industrial cleaning agent designed to remove
          oils, grease and other contaminants from a wide range of surfaces and
          materials.
        </p>
        <p className="mt-4">
          Its formulation evaporates while leaving minimal residue, helping
          prepare surfaces for subsequent inspection or other industrial
          processes.
        </p>
      </>
    ),

    features: [
      "Suitable for a wide range of substrates",
      "Removes oils, grease and other contaminants",
      "Evaporates with minimal residue",
      "Suitable for industrial surface cleaning",
    ],
  },
  "FLUXO P172": {
    description: (
      <>
        <p>
          FLUXO P172 is a biodegradable red dye penetrant developed for
          water-washable and solvent-removable inspection processes. Formulated
          using environmentally considerate solvents, it offers Level 2
          sensitivity for detecting surface-breaking discontinuities in
          industrial components.
        </p>

        <p className="mt-4">
          Its biodegradable formulation can help reduce waste management and
          disposal costs. Direct discharge of treated effluent may be considered
          only with approval from the organisation responsible for the receiving
          wastewater treatment facility.
        </p>
      </>
    ),

    features: [
      "Formulated without petroleum distillates",
      "Passes the OECD ready biodegradability test",
      "Biodegradation greater than 80% (OECD 302B)",
      "Non-flammable",
      "Odourless",
      "Classified by the manufacturer as non-harmful",
      "Type II – Sensitivity Level 2",
      "Water-washable and solvent-removable",
    ],

    packaging: ["Aerosol cans: 500mL", "Drums: 5L and 200L"],

    conformity: [
      "ISO 3452 – Sensitivity Level 2",
      "ASTM E1417",
      "ASTM E165",
      "RCC-M Code",
      "ASME Boiler and Pressure Vessel Code – Section V",
      "Low in sulphur and halogens",
    ],
  },
  "FLUXO R175": {
    description: (
      <>
        <p>
          FLUXO R175 is a non-aqueous developer formulated for visible and
          fluorescent penetrant testing. It forms a thin, opaque white coating
          on the inspected surface, providing a contrasting background that
          helps reveal surface discontinuities.
        </p>

        <p className="mt-4">
          Its uniform coverage supports clear inspection indications and is
          suitable for processing temperatures between 10°C and 50°C.
        </p>
      </>
    ),

    features: [
      "Thin, uniform and opaque coating",
      "Simple application process",
      "Excellent background contrast",
      "Easy surface cleaning",
      "Non-aqueous solvent-based formulation",
    ],

    packaging: ["Aerosol cans: 300mL and 500mL", "Drums: 5L and 10L"],

    conformity: [
      "ISO 3452 – Forms d/e",
      "ASTM E1417",
      "ASTM E165",
      "RCC-M Code",
      "ASME Boiler and Pressure Vessel Code – Section V",
      "Low in sulphur and halogens",
      "PMUC / EDF",
    ],
  },
  "FLUXO R180": {
    description: (
      <>
        <p>
          FLUXO R180 is a non-aqueous developer designed for visible and
          fluorescent penetrant inspection. It deposits an opaque white layer on
          the test surface, creating a contrasting background that helps make
          penetrant indications easier to identify.
        </p>

        <p className="mt-4">
          Developed for low-temperature inspection, it can be applied below 10°C
          as well as under normal processing conditions between 10°C and 50°C.
        </p>
      </>
    ),

    features: [
      "Thin, even and opaque coating",
      "Rapid drying, including at low temperatures",
      "Excellent background contrast",
      "Easy to clean after inspection",
      "Non-aqueous solvent-based formulation",
    ],

    packaging: ["Aerosol cans: 500mL"],

    conformity: [
      "ISO 3452 – Forms d/e",
      "ISO 3452-6 – Low Temperature",
      "ASTM E1417",
      "ASTM E165",
      "RCC-M Code",
      "ASME Boiler and Pressure Vessel Code – Section V",
      "Low in sulphur and halogens",
    ],
  },
  "FLUXO S190": {
    description: (
      <>
        <p>
          FLUXO S190 is a solvent-based cleaning agent developed for preparing
          component surfaces before non-destructive testing. It also serves as a
          penetrant remover, helping eliminate excess penetrant from the surface
          during inspection.
        </p>

        <p className="mt-4">
          Suitable for both fluorescent and visible penetrant testing, it is
          formulated to clean without leaving residue on the inspected surface.
          It can be used at processing temperatures between 10°C and 50°C, as
          well as in low-temperature applications.
        </p>
      </>
    ),

    features: [
      "Fast-drying formulation",
      "Acetone-free formulation",
      "Low odour",
      "Leaves no residue after cleaning",
      "Suitable for use throughout the penetrant testing process",
    ],

    packaging: ["Aerosol cans: 500mL", "Drums: 5L and 200L"],

    conformity: [
      "ISO 3452",
      "ISO 3452-6 – Low Temperature",
      "ASTM E1417",
      "ASTM E165",
      "RCC-M Code",
      "ASME Boiler and Pressure Vessel Code – Section V",
      "Low in sulphur and halogens",
      "PMUC / EDF",
    ],
  },
  "FLUXO N150": {
    description:
      "A quick-evaporating cleaner and remover for a wide range of substrates. The presentation describes its use for removing oils, grease and other contaminants.",
    features: [
      "Cleaner and remover",
      "Can be used in PT and MPI",
      "Quick evaporation",
      "Leaves minimal residue as it evaporates",
      "Stated usage temperature: -20°C to +50°C",
    ],
  },
  "FLUXO 8701": {
    description: (
      <>
        <p>
          FLUXO 8701 is a water-washable and solvent-removable fluorescent
          penetrant designed for use on rough or unmachined surfaces to reveal
          larger discontinuities in non-safety-critical components.
        </p>
        <p className="mt-4">
          It is ideal for inspecting automotive and general industrial
          components.
        </p>
      </>
    ),
    features: [
      "Excellent washability",
      "Low fluorescence background",
      "Low viscosity",
    ],
    packaging: ["5 L drum", "200 L drum"],
    conformity: [
      "ISO 3452 – Sensitivity Level 1",
      "ASTM E1417",
      "ASTM E165",
      "RCC-M Code",
      "ASME Boiler and Pressure Vessel Code, Section V",
      "Low sulphur and halogens",
    ],
  },
  "FLUXO 8702": {
    description: (
      <>
        <p>
          FLUXO 8702 is a multi-purpose fluorescent penetrant that can be
          removed using water washing or suitable solvents. It is designed to
          reveal surface discontinuities such as cracks, seams, laps,
          laminations and porosity.
        </p>
        <p className="mt-4">
          It is suitable for inspection across various components and materials,
          including castings, turbine components, welds, forgings, and both
          rough and machined surfaces.
        </p>
      </>
    ),

    features: [
      "Excellent washability",
      "Low fluorescent background",
      "Low viscosity",
    ],

    packaging: ["500 mL aerosol can", "5 L, 25 L, 200 L and 1,000 L drums"],

    conformity: [
      "ISO 3452 – Sensitivity Level 2",
      "ASTM E1417",
      "ASTM E165",
      "RCC-M Code / ASME",
      "ASME Boiler and Pressure Vessel Code – Section V",
      "Low sulphur and halogen content",
    ],
  },

  "FLUXO 8703": {
    description: (
      <>
        <p>
          FLUXO 8703 is a water-washable and solvent-removable fluorescent
          penetrant designed to reveal smaller and finer indications in
          safety-critical components across industrial applications.
        </p>
      </>
    ),
    features: [
      "Controlled washability",
      "Low fluorescence background",
      "Low viscosity",
    ],
    packaging: ["5 L drum", "200 L drum", "1000 L container"],
    conformity: [
      "ISO 3452 – Sensitivity Level 3",
      "ASTM E1417",
      "ASTM E165",
      "RCC-M Code / ASME",
      "ASME Boiler and Pressure Vessel Code, Section V",
      "Low sulphur and halogens",
    ],
  },
  "FLUXO US-3 And FLUXO US-9": {
    description: (
      <>
        <p>
          FLUXO US-3 and FLUXO US-9 are high-performance, general-purpose
          ultrasonic couplant gels developed for ultrasonic inspection
          applications.
        </p>
        <p className="mt-4">
          FLUXO US-3 is an uncoloured, glycerine-free gel compatible with
          composite materials. FLUXO US-9 is a blue gel with low sulphur and
          halogen content for nuclear applications.
        </p>
      </>
    ),
    features: [
      "Ready to use",
      "Non-dangerous, odourless and non-toxic, as stated by the manufacturer",
      "High level of anticorrosive protection",
      "Slower drying for extended inspection time",
    ],
    packaging: ["250 mL", "2.5 L", "10 L"],
  },
  "FLUXO US-90": {
    description: (
      <>
        <p>
          FLUXO US-90 is an additive for water used in ultrasonic equipment. Its
          formulation contains an anticorrosive agent, surfactant, anti-foaming
          agent, bactericide and other additives.
        </p>
      </>
    ),
    features: [
      "Reduces surface tension in water baths",
      "Helps eliminate water bubbles during inspection",
    ],
    typicalUse: ["Dilution: 25 g/L in water"],
    packaging: ["10 kg container"],
  },
  "FLUXO FS015": {
    description: (
      <>
        <p>
          FLUXO FS015 is a petroleum-based carrier fluid developed for Magnetic
          Particle Inspection (MPI). It is formulated as a high-flash-point
          petroleum distillate for use with magnetic inspection powders.
        </p>

        <p className="mt-4">
          During inspection, the prepared magnetic particle suspension is
          sprayed onto the component surface during magnetisation. Defects
          produce fluorescent indications under UV light when used with
          fluorescent magnetic powders.
        </p>
      </>
    ),

    features: [
      "High flash point above 100°C",
      "Colourless liquid formulation",
      "Stable product",
      "Processing temperature: 0°C to 50°C",
      "Designed for use with fluorescent magnetic powders",
    ],

    typicalUse: [
      "Carrier fluid for magnetic particle inspection",
      "Associated powders: FLUXO 22D and FLUXO L",
      "Apply by spraying during magnetisation",
    ],

    packaging: ["10 L container", "200 L drum"],

    conformity: [
      "EN ISO 9934-2",
      "ASTM E1444",
      "ASTM E709",
      "ASME Boiler and Pressure Vessel Code, Section V",
      "RCC-M Code",
      "AMS 2641 Type 1",
      "AIRBUS AITM 6",
      "SAFRAN DMR70-520 and IN5300",
      "SNECMA DMC 0070",
    ],
  },
  "FLUXO FT931": {
    description: (
      <>
        <p>
          FLUXO FT931 is a concentrated fluorescent tracer developed for
          detecting leaks in closed hydraulic and petroleum-based systems. It is
          compatible with hydraulic oils, petroleum solvents and diesel.
        </p>

        <p className="mt-4">
          The tracer appears dark red under normal lighting and produces an
          intense yellow-green fluorescence under UV-A light at 365 nm, making
          leaks easier to identify during inspection.
        </p>
      </>
    ),

    features: [
      "Highly concentrated liquid formulation",
      "Bright yellow-green fluorescence under UV-A light",
      "Fully miscible with oils and petroleum fractions",
      "Insoluble in water",
      "Suitable for detecting small and intermittent leaks",
    ],

    typicalUse: [
      "Typical dilution: 0.1% by volume",
      "Use with hydraulic oils, petroleum solvents and diesel",
      "Inspection using UV-A light at 365 nm",
    ],

    packaging: ["5 L container"],
  },
  "FLUXO FT959": {
    description: (
      <>
        <p>
          FLUXO FT959 is a concentrated, water-soluble fluorescent tracer
          developed for detecting leaks in closed systems containing water-based
          fluids, including water and coolants.
        </p>

        <p className="mt-4">
          The product appears dark red under normal lighting and produces an
          intense yellow-green fluorescence under UV-A light at 365 nm, making
          leaks easier to identify.
        </p>
      </>
    ),

    features: [
      "Concentrated fluorescent tracer",
      "Yellow-green fluorescence under UV-A light",
      "Soluble in water",
      "Insoluble in petroleum-based fluids",
      "Compatible with water-based systems",
    ],

    typicalUse: [
      "Typical dilution: 0.02–0.05% by volume",
      "For water and water-based coolant systems",
      "Inspection using UV-A light at 365 nm",
    ],

    packaging: ["1 L bottle", "1 kg powder"],
  },
  "FLUXO 215": {
    description: (
      <>
        <p>
          FLUXO 215 is a water-based magnetic particle formulation containing
          black magnetic powder, wetting agents, anti-foaming agents,
          bactericide, rust inhibitor and other additives.
        </p>
        <p className="mt-4">
          It is designed for Magnetic Particle Inspection (MPI), producing clear
          indications under visible light.
        </p>
      </>
    ),

    features: [
      "Clear indications under visible light",
      "Non-flammable, as stated by the manufacturer",
      "Manufacturer classifies it as a non-dangerous product",
    ],

    packaging: ["200 g bottle", "400 mL ready-to-use aerosol can"],

    typicalUse: ["Recommended dilution: 20 g/L in water"],
  },
  "FLUXO 307": {
    description: (
      <>
        <p>
          FLUXO 307 is a highly sensitive, water-based fluorescent concentrate
          developed for Magnetic Particle Inspection (MPI). It contains
          anticorrosion, anti-foaming and wetting agents, so additional bath
          additives are not required.
        </p>
        <p className="mt-4">
          It is intended for applications where a high level of anticorrosion
          protection is required. FLUXO 307 is also available as a ready-to-use
          aerosol product.
        </p>
      </>
    ),

    features: [
      "High-level anticorrosion protection",
      "Clear indications under UV light",
      "Contains anti-foaming and wetting agents",
      "No additional bath additives required",
      "Manufacturer states that it is non-dangerous and non-flammable",
    ],

    packaging: [
      "1 kg container",
      "5 kg container",
      "400 mL ready-to-use aerosol can",
    ],

    conformity: ["AMS 3044", "SAE AS4792"],

    typicalUse: ["Dilution: 20 g/L in water"],
  },
};

function createSlug(code: string) {
  return code.toLowerCase().replace(/\s+/g, "-");
}


export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>,
}): Promise<Metadata> {
  const { slug } = await params;

  const group = productGroups.find((category) =>
    category.products.some(
      (product) => createSlug(product.code) === slug
    )
  );

  const product = group?.products.find(
    (item) => createSlug(item.code) === slug
  );

  if (!product || !group) {
    return {
      title: "Product Not Found | Kaotheem",
    };
  }

  return {
    title: `${product.code} | ${product.name} | Kaotheem`,
    description: `Explore ${product.code} by SREM Technologies. ${product.name} for ${group.title.toLowerCase()} applications. Enquire about FLUXO products from Kaotheem Energy Services in Nigeria.`,
    alternates: {
      canonical: `https://kaotheem.com/products/${slug}`,
    },
    openGraph: {
      title: `${product.code} | Kaotheem Energy Services`,
      description: `Learn about ${product.code} from the FLUXO product range by SREM Technologies. Contact Kaotheem for enquiries.`,
      url: `https://kaotheem.com/products/${slug}`,
      type: "website",
    },
  };
}


export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const group = productGroups.find((category) =>
    category.products.some((product) => createSlug(product.code) === slug),
  );

  const product = group?.products.find(
    (item) => createSlug(item.code) === slug,
  );

  if (!product || !group) {
    notFound();
  }

  const details = productDetails[product.code];

  const description =
    details?.description ??
    `${product.name} from the FLUXO range by SREM Technologies, intended for ${group.title.toLowerCase()} applications. Contact Kaotheem Energy Services for the manufacturer's technical datasheet and product-specific information.`;

  const features = details?.features ?? [
    product.name,
    `Product category: ${group.title}`,
    "Contact us for technical documentation and application guidance.",
  ];

  const image = productImages[product.code] || "/images/fluxo_full.jpg";

  return (
    <main className="min-h-screen bg-[#071321] text-white">
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <Link
          href="/products#catalogue"
          className="text-sm font-semibold text-blue-400 transition hover:text-white"
        >
          ← Back to Product Catalogue
        </Link>

        <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:items-start">
          <div className="order-1 lg:order-2">
            <div className="relative aspect-square overflow-hidden bg-white">
              <Image
                src={image}
                alt={`${product.code} - ${product.name}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-8"
              />
            </div>
          </div>

          <div className="order-2 lg:order-1">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
              {group.title}
            </p>

            <h1 className="mt-4 text-4xl font-bold sm:text-5xl">
              {product.code}
            </h1>

            <h2 className="mt-4 text-xl font-semibold text-slate-300">
              {product.name}
            </h2>

            <div className="mt-8 border-t border-white/10 pt-8">
              {description}
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-bold">Product Characteristics</h3>

              <ul className="mt-4 space-y-3">
                {features.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-3 text-sm leading-7 text-slate-400"
                  >
                    <span className="text-blue-400">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Typical Use */}
            {details?.typicalUse && (
              <div className="mt-8 border-t border-white/10 pt-8">
                <h3 className="text-lg font-bold text-white">Typical Use</h3>

                <ul className="mt-4 space-y-3">
                  {details.typicalUse.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-7 text-slate-400"
                    >
                      <span className="text-blue-400">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Packaging */}
            {details?.packaging && (
              <div className="mt-8 border-t border-white/10 pt-8">
                <h3 className="text-lg font-bold text-white">Packaging</h3>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {details.packaging.map((item) => (
                    <div
                      key={item}
                      className="border border-white/10 bg-white/[0.03] px-4 py-4 text-sm text-slate-300 transition hover:border-blue-500/50"
                    >
                      <span className="mr-2 text-blue-400">◆</span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Conformity & Standards */}
            {details?.conformity && (
              <div className="mt-8 border-t border-white/10 pt-8">
                <h3 className="text-lg font-bold text-white">
                  Conformity & Standards
                </h3>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {details.conformity.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 text-sm leading-6 text-slate-300"
                    >
                      <span className="mt-0.5 text-blue-400">✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={`mailto:info@kaotheem.com?subject=${encodeURIComponent(
                  `Enquiry - ${product.code}`,
                )}&body=${encodeURIComponent(
                  `Hello Kaotheem Team,\n\nI would like to enquire about ${product.code} - ${product.name}.\n\nPlease provide pricing, availability and technical documentation.\n\nThank you.`,
                )}`}
                className="bg-blue-600 px-7 py-4 text-sm font-semibold transition hover:bg-blue-500"
              >
                Enquire About This Product →
              </a>

              <Link
                href="/products#catalogue"
                className="border border-white/20 px-7 py-4 text-sm font-semibold transition hover:border-blue-400"
              >
                View All Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
