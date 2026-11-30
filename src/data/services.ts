export interface ServicePreviewItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  href: string;
}

export interface DetailedServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
}

export const HOME_SERVICES: ServicePreviewItem[] = [
  {
    id: "exhibition-stall-design",
    number: "01",
    title: "Exhibition Stall Design & 3D Visualization",
    shortDescription:
      "Architectural concepting, visitor flow planning, lighting layouts, and photorealistic 3D spatial renders tailored to your footprint.",
    image: "/images/services/service-design.jpg",
    imageAlt: "Architectural 3D visualization of an exhibition stall structure",
    href: "/services#concept-design",
  },
  {
    id: "exhibition-stall-fabrication",
    number: "02",
    title: "Exhibition Stall Fabrication",
    shortDescription:
      "In-house quality timber joinery, metal frameworks, custom finishes, and pre-show trial assembly built for visual permanence.",
    image: "/images/services/service-fabrication.jpg",
    imageAlt: "Precision exhibition stall fabrication components and fluted wood wall panels",
    href: "/services#build-production",
  },
  {
    id: "custom-stall-structures",
    number: "03",
    title: "Custom Stall Structures & Production",
    shortDescription:
      "Bespoke architectural forms, cantilevered canopies, double-deck mezzanines, and integrated media surfaces engineered to spec.",
    image: "/images/services/service-structures.jpg",
    imageAlt: "Monumental double-deck custom exhibition structure in a trade hall",
    href: "/services#build-production",
  },
  {
    id: "booth-setup-installation",
    number: "04",
    title: "Booth Setup & Installation",
    shortDescription:
      "Coordinated freight delivery, precision rigging, seamless wall alignment, and electrical/lighting calibration on the venue floor.",
    image: "/images/services/service-installation.jpg",
    imageAlt: "Exhibition booth installation and precision lighting calibration on-site",
    href: "/services#logistics-installation",
  },
  {
    id: "event-production-execution",
    number: "05",
    title: "Event Production & Execution",
    shortDescription:
      "Dedicated on-site supervision, quality assurance walkthroughs, and responsive technical coordination throughout the exhibition run.",
    image: "/images/services/service-execution.jpg",
    imageAlt: "Live architectural exhibition pavilion with integrated warm illumination",
    href: "/services#onsite-management",
  },
  {
    id: "turnkey-exhibition-solutions",
    number: "06",
    title: "Complete Turnkey Exhibition Solutions",
    shortDescription:
      "Single-point responsibility uniting spatial design, fabrication, logistics, installation, dismantling, and reusable asset care.",
    image: "/images/services/service-turnkey.jpg",
    imageAlt: "Finished turnkey international exhibition pavilion ready for opening day",
    href: "/services#post-show-support",
  },
];

export const DETAILED_SERVICES: DetailedServiceItem[] = [
  {
    id: "concept-design",
    number: "01",
    title: "Concept & Design",
    tagline: "Spatial storytelling translated into buildable architecture.",
    description:
      "Creative concepts, space planning, layout design, 3D visualization, and design development. We align architectural proportions, sightlines, material palettes, and visitor circulation with your exhibition goals before fabrication begins.",
    deliverables: [
      "Spatial strategy & floor-plan zoning",
      "Architectural 3D concepts & material boards",
      "Lighting & focal-wall elevation studies",
      "Technical CAD & shop-ready construction drawings",
    ],
    image: "/images/services/service-design.jpg",
    imageAlt: "Architectural 3D exhibition booth concept visualization",
  },
  {
    id: "build-production",
    number: "02",
    title: "Build & Production",
    tagline: "Crafted structural integrity and museum-grade finishing.",
    description:
      "High-quality fabrication, material selection, custom structures, production detailing, and finishing. Every structural frame, fluted surface, display plinth, and integrated fascia is manufactured with precision tolerances.",
    deliverables: [
      "Custom timber, stone-laminate & metal fabrication",
      "Double-deck & cantilevered structural engineering",
      "Bespoke display vitrines, counters & seating",
      "Large-format graphic & dimensional signage production",
    ],
    image: "/images/services/service-fabrication.jpg",
    imageAlt: "Exhibition fabrication assembly bay with custom wood and aluminum modules",
  },
  {
    id: "logistics-installation",
    number: "03",
    title: "Logistics & Installation",
    tagline: "Disciplined transit and precision show-floor assembly.",
    description:
      "Transportation, logistics coordination, booth installation, and on-site setup. Our crews sequence crating, venue dock scheduling, rigging, structural erection, and lighting alignment so build windows stay predictable.",
    deliverables: [
      "Protective crating & scheduled freight coordination",
      "Venue compliance & organizer technical filings",
      "Precision structural assembly & graphic installation",
      "AV mounting & architectural lighting focus",
    ],
    image: "/images/services/service-installation.jpg",
    imageAlt: "On-site exhibition installation and lighting rig alignment",
  },
  {
    id: "onsite-management",
    number: "04",
    title: "On-Site Management",
    tagline: "Single-point oversight from first beam to final inspection.",
    description:
      "Project coordination, quality control, installation supervision, and execution management. Your dedicated EXVORIQ site lead coordinates trades, verifies surface finishes, and signs off every detail ahead of opening.",
    deliverables: [
      "Dedicated on-site project supervision",
      "Electrical, rigging & safety compliance coordination",
      "Pre-opening finish & lighting quality audit",
      "Live show-floor technical standby support",
    ],
    image: "/images/services/service-execution.jpg",
    imageAlt: "Completed brand exhibition pavilion illuminated for event execution",
  },
  {
    id: "storage-asset-management",
    number: "05",
    title: "Storage & Asset Management",
    tagline: "Modular longevity across multi-city exhibition calendars.",
    description:
      "Storage solutions and management of reusable exhibition assets and materials. We catalog modular structural elements, custom furniture, and architectural hardware so future shows deploy faster with lower material waste.",
    deliverables: [
      "Component cataloging & condition inspection",
      "Protective archival warehousing between shows",
      "Refurbishment & surface refresh prior to redeployment",
      "Modular reconfiguration for varying booth footprints",
    ],
    image: "/images/services/service-structures.jpg",
    imageAlt: "Engineered modular exhibition structure built for multi-show redeployment",
  },
  {
    id: "post-show-support",
    number: "06",
    title: "Post-Show Support",
    tagline: "Clean dismantling and readiness for what comes next.",
    description:
      "Dismantling, post-event logistics, reporting, and support for future exhibitions. Once the doors close, our crew carefully strikes the stand, packs reusable modules, clears the hall on schedule, and documents takeaways.",
    deliverables: [
      "Scheduled teardown & venue clearance",
      "Asset recovery, repacking & return freight",
      "Post-event structural condition summary",
      "Adaptations & planning for upcoming exhibitions",
    ],
    image: "/images/services/service-turnkey.jpg",
    imageAlt: "Complete turnkey exhibition pavilion showcasing post-show readiness",
  },
];
