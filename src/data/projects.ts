export type ProjectCategory =
  | "All Projects"
  | "Exhibition Booths"
  | "Custom Structures"
  | "Brand Experiences"
  | "Corporate Exhibitions";

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, "All Projects">;
  isConcept: boolean;
  statusLabel: string;
  footprint: string;
  spatialTypology: string;
  shortDescription: string;
  overview: string;
  designIntent: string;
  materials: string[];
  buildDetails: string[];
  heroImage: string;
  gallery: {
    src: string;
    alt: string;
    caption: string;
  }[];
  featured?: boolean;
  layoutSize?: "large" | "compact";
}

export const PORTFOLIO_CATEGORIES: ProjectCategory[] = [
  "All Projects",
  "Exhibition Booths",
  "Custom Structures",
  "Brand Experiences",
  "Corporate Exhibitions",
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "monolith-horizon",
    slug: "monolith-horizon-pavilion",
    title: "Monolith Horizon Pavilion",
    category: "Custom Structures",
    isConcept: true,
    statusLabel: "Conceptual Visualization",
    footprint: "12m × 10m Island (Double-Deck)",
    spatialTypology: "Architectural Double-Deck Pavilion",
    shortDescription:
      "A two-tier architectural concept defined by a cantilevered obsidian fascia, travertine display monoliths, and a private mezzanine lounge.",
    overview:
      "Developed as an architectural concept study for flagship international trade fairs, Monolith Horizon pairs monumental ground-level exhibition clarity with an elevated executive meeting tier.",
    designIntent:
      "Vertical timber louvers filter hall sightlines to create acoustic calm inside while preserving dramatic three-axis visibility from surrounding aisles.",
    materials: [
      "Honed travertine-finish architectural composite",
      "Blackened matte steel primary portal frame",
      "Quarter-sawn fluted white oak slats",
      "2700K recessed champagne linear LED channels",
    ],
    buildDetails: [
      "Engineered bolted steel mezzanine truss system",
      "Modular floor cassette deck with concealed cable channels",
      "Pre-finished architectural wall cassettes for rapid hall rigging",
    ],
    heroImage: "/images/projects/concept-monolith.jpg",
    gallery: [
      {
        src: "/images/projects/concept-monolith.jpg",
        alt: "Monolith Horizon double-deck architectural exhibition pavilion concept",
        caption: "Primary exterior elevation showing cantilevered upper fascia and vertical oak screen.",
      },
      {
        src: "/images/services/service-structures.jpg",
        alt: "Double-deck mezzanine structural framing perspective",
        caption: "Mezzanine structural alignment and recessed ceiling illumination study.",
      },
      {
        src: "/images/services/service-fabrication.jpg",
        alt: "Fluted timber and milled aluminum fabrication detail",
        caption: "Workshop joinery detail of fluted timber fins and anodized connectors.",
      },
    ],
    featured: true,
    layoutSize: "large",
  },
  {
    id: "atelier-lumiere",
    slug: "atelier-lumiere-showcase",
    title: "Atelier Lumière Showcase",
    category: "Exhibition Booths",
    isConcept: true,
    statusLabel: "Conceptual Visualization",
    footprint: "9m × 6m Peninsula",
    spatialTypology: "Gallery-Style Display Booth",
    shortDescription:
      "A serene gallery-inspired stand concept sculpted from curved mineral-plaster arches, champagne brass vitrines, and museum-grade lighting.",
    overview:
      "Conceptualized for luxury objects, horology, and fine consumer design showcases, Atelier Lumière treats the booth footprint like an intimate architectural gallery.",
    designIntent:
      "Soft curved colonnades guide visitors inward from open aisles toward illuminated centerpiece plinths without visual clutter.",
    materials: [
      "Textured warm ivory mineral-plaster cladding",
      "Brushed champagne brass vitrine framing",
      "Honed limestone plinth bases",
      "Low-glare 95+ CRI museum track accents",
    ],
    buildDetails: [
      "CNC-milled curved MDF arch ribs for seamless radius transitions",
      "Lockable low-iron museum glass display hoods",
      "Concealed under-plinth ballast & power distribution",
    ],
    heroImage: "/images/projects/concept-atelier-lumiere.jpg",
    gallery: [
      {
        src: "/images/projects/concept-atelier-lumiere.jpg",
        alt: "Atelier Lumiere curved ivory plaster exhibition booth concept",
        caption: "Curved mineral-plaster colonnade framing bespoke champagne brass vitrines.",
      },
      {
        src: "/images/industries/ind-luxury.jpg",
        alt: "Luxury pavilion material atmosphere and warm lighting study",
        caption: "Perimeter lighting grazing textured stone and warm metallic finishes.",
      },
    ],
    featured: true,
    layoutSize: "compact",
  },
  {
    id: "kinetic-frame",
    slug: "kinetic-frame-structure",
    title: "Kinetic Frame Structure",
    category: "Custom Structures",
    isConcept: true,
    statusLabel: "Conceptual Visualization",
    footprint: "10m × 8m Corner / Island",
    spatialTypology: "Modular Architectural Lattice",
    shortDescription:
      "An interlocking bronze-anodized portal system paired with suspended acoustic timber baffles for multi-show modular adaptability.",
    overview:
      "Designed around repeatability and precision engineering, Kinetic Frame demonstrates how custom architectural presence can be achieved with reconfigurable structural bays.",
    designIntent:
      "Rhythmic structural ribs frame product demonstrations while an overhead acoustic baffle plane softens convention-hall noise.",
    materials: [
      "Anodized bronze structural aluminum profiles",
      "Suspended acoustic felt & oak ceiling baffles",
      "Matte obsidian architectural infill panels",
      "Integrated vertical light blades",
    ],
    buildDetails: [
      "Tool-assisted cam-lock portal connectors for fast site builds",
      "Configurable 2m structural bay grid supporting 6m to 12m widths",
      "Flight-cased electrical harnesses for plug-and-play rigging",
    ],
    heroImage: "/images/projects/concept-kinetic-frame.jpg",
    gallery: [
      {
        src: "/images/projects/concept-kinetic-frame.jpg",
        alt: "Kinetic Frame interlocking bronze portal exhibition structure concept",
        caption: "Rhythmic architectural portal bays with suspended timber acoustic ceiling.",
      },
      {
        src: "/images/services/service-installation.jpg",
        alt: "Precision lighting rig and modular wall alignment during installation",
        caption: "Site alignment study for structural frame leveling and light blade calibration.",
      },
    ],
    featured: true,
    layoutSize: "compact",
  },
  {
    id: "veridian-corporate-forum",
    slug: "veridian-corporate-forum",
    title: "Veridian Corporate Forum",
    category: "Corporate Exhibitions",
    isConcept: true,
    statusLabel: "Conceptual Visualization",
    footprint: "15m × 10m Island",
    spatialTypology: "Enterprise Summit & Briefing Pavilion",
    shortDescription:
      "An enterprise exhibition pavilion balancing an open oak briefing amphitheater with enclosed acoustic glass meeting suites.",
    overview:
      "Conceived for B2B technology and corporate summits, this pavilion solves the dual demand of public thought-leadership programming and confidential executive briefings.",
    designIntent:
      "Stepped architectural oak seating anchors the open corner, while smoked acoustic glass pods at the rear provide discreet meeting sanctuaries.",
    materials: [
      "Natural European white oak architectural millwork",
      "Acoustic wool felt wall paneling",
      "Smoked laminated acoustic glass partitions",
      "Matte charcoal powder-coated steel ceiling grid",
    ],
    buildDetails: [
      "Integrated cable floor raceways under amphitheater risers",
      "Demountable glazed meeting room cassettes with air-transfer vents",
      "Integrated micro-LED briefing wall fascia",
    ],
    heroImage: "/images/projects/concept-veridian-corp.jpg",
    gallery: [
      {
        src: "/images/projects/concept-veridian-corp.jpg",
        alt: "Veridian Corporate Forum oak briefing amphitheater and glass pods concept",
        caption: "Open oak briefing forum adjacent to acoustic executive meeting suites.",
      },
      {
        src: "/images/industries/ind-corporate.jpg",
        alt: "Corporate hospitality lounge architectural visualization",
        caption: "Executive hospitality lounge and reception counter perspective.",
      },
    ],
    featured: true,
    layoutSize: "large",
  },
  {
    id: "apex-mobility-stage",
    slug: "apex-mobility-stage",
    title: "Apex Mobility Stage",
    category: "Brand Experiences",
    isConcept: true,
    statusLabel: "Conceptual Visualization",
    footprint: "18m × 12m Island",
    spatialTypology: "Automotive & Mobility Showcase Stage",
    shortDescription:
      "A sculpted matte-charcoal cantilevered wing canopy hovering over a monolithic stone display platform with diffused sky-panel lighting.",
    overview:
      "Engineered conceptually for automotive, EV, and industrial mobility showcases where overhead reflection and clean perimeter sightlines define hero presentation.",
    designIntent:
      "A single sweeping ceiling plane acts as a softbox luminaire, casting continuous specular lines across vehicle or hardware contours.",
    materials: [
      "Tensioned stretch-fabric diffused skylight canopy",
      "Matte obsidian architectural aluminum cladding",
      "Honed basalt-tone modular stage decking",
      "Warm champagne perimeter floor wash",
    ],
    buildDetails: [
      "Load-rated engineered steel stage sub-frame",
      "High-output DMX-dimmable diffused ceiling plenum",
      "Flush perimeter ramp edging for seamless floor access",
    ],
    heroImage: "/images/projects/concept-apex-mobility.jpg",
    gallery: [
      {
        src: "/images/projects/concept-apex-mobility.jpg",
        alt: "Apex Mobility cantilevered wing canopy exhibition stage concept",
        caption: "Sculpted cantilevered wing canopy illuminating a monolithic stone stage.",
      },
      {
        src: "/images/industries/ind-automotive.jpg",
        alt: "Automotive exhibition pavilion lighting study",
        caption: "Architectural perspective highlighting stage reflections and perimeter framing.",
      },
    ],
    featured: false,
    layoutSize: "large",
  },
  {
    id: "solstice-sensory-gallery",
    slug: "solstice-sensory-gallery",
    title: "Solstice Brand Gallery",
    category: "Brand Experiences",
    isConcept: true,
    statusLabel: "Conceptual Visualization",
    footprint: "8m × 8m Corner",
    spatialTypology: "Experiential Retail & Hospitality Pavilion",
    shortDescription:
      "Tactile limewash architecture, recessed brass product niches, and a sculpted travertine tasting bar designed for sensory brand storytelling.",
    overview:
      "A conceptual brand activation booth crafted for lifestyle, fragrance, and consumer design labels seeking warmth and unhurried spatial intimacy.",
    designIntent:
      "Material tactility and grazing warm light draw visitors off busy aisles into an experiential hospitality anchor.",
    materials: [
      "Hand-troweled warm limewash finish",
      "Brushed brass recessed alcove shelving",
      "Monolithic travertine hospitality counter",
      "Warm 2700K indirect grazing illumination",
    ],
    buildDetails: [
      "Lightweight honeycomb-core counter frames clad in stone veneer",
      "Integrated concealed storage & chilled hospitality recess",
      "Quick-install seamless wall skinning panels",
    ],
    heroImage: "/images/projects/concept-solstice-gallery.jpg",
    gallery: [
      {
        src: "/images/projects/concept-solstice-gallery.jpg",
        alt: "Solstice experiential brand pavilion with limewash walls and brass niches",
        caption: "Recessed brass display niches paired with a monolithic travertine hospitality island.",
      },
      {
        src: "/images/services/service-turnkey.jpg",
        alt: "Turnkey exhibition lounge seating and stone arch architecture",
        caption: "Adjacent hospitality seating zone bathed in warm directional light.",
      },
    ],
    featured: false,
    layoutSize: "compact",
  },
];
