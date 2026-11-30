export interface IndustryItem {
  id: string;
  number: string;
  title: string;
  homeTitle: string;
  shortDescription: string;
  requirements: string[];
  designApproach: string;
  image: string;
  imageAlt: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "technology",
    number: "01",
    title: "Technology",
    homeTitle: "Technology & Innovation",
    shortDescription:
      "Precision architectural environments engineered for live software demonstrations, hardware launches, and developer briefings.",
    requirements: [
      "Concealed high-capacity power & fiber cable management",
      "Seamless LED / AV wall integration without glare",
      "Acoustic separation between demo pods and open traffic",
    ],
    designApproach:
      "Clean structural grids, integrated media monoliths, and calibrated lighting that highlight screens and prototypes without visual noise.",
    image: "/images/industries/ind-tech.jpg",
    imageAlt: "Modern technology exhibition pavilion with integrated architectural screens",
  },
  {
    id: "automotive",
    number: "02",
    title: "Automotive",
    homeTitle: "Automotive",
    shortDescription:
      "High-load architectural stages and sweeping overhead luminaires built to frame vehicles, mobility hardware, and engineering components.",
    requirements: [
      "Engineered stage sub-frames rated for heavy vehicle loads",
      "Even, specular-controlled ceiling softbox illumination",
      "Clear 360-degree sightlines and perimeter crowd flow",
    ],
    designApproach:
      "Sculpted cantilevered canopies, honed basalt-tone decking, and bespoke component plinths that elevate engineering craft.",
    image: "/images/industries/ind-automotive.jpg",
    imageAlt: "Automotive exhibition pavilion with dramatic overhead canopy lighting",
  },
  {
    id: "healthcare",
    number: "03",
    title: "Healthcare",
    homeTitle: "Healthcare & Pharma",
    shortDescription:
      "Calm, hygienic architectural booths designed for clinical credibility, scientific consultation, and medical device showcases.",
    requirements: [
      "Private consultation suites for clinical and regulatory discussions",
      "Seamless, crisp white and warm neutral surface finishes",
      "Clear compliance-friendly information and literature zones",
    ],
    designApproach:
      "Luminous ivory architectural volumes softened with natural timber accents and diffused gallery lighting to convey trust and clarity.",
    image: "/images/industries/ind-healthcare.jpg",
    imageAlt: "Clean luminous healthcare and pharma exhibition pavilion",
  },
  {
    id: "corporate",
    number: "04",
    title: "Corporate",
    homeTitle: "Corporate & Enterprise",
    shortDescription:
      "Executive-grade pavilions balancing brand authority, private B2B meeting rooms, and curated hospitality lounges.",
    requirements: [
      "Sound-attenuated executive meeting rooms and reception desks",
      "Double-deck capacity for larger international summit footprints",
      "Integrated hospitality and back-of-house storage efficiency",
    ],
    designApproach:
      "Architectural proportion, rich oak and charcoal contrast, and clear spatial hierarchy separating public welcome from executive dialogue.",
    image: "/images/industries/ind-corporate.jpg",
    imageAlt: "Corporate enterprise exhibition pavilion with executive meeting lounge",
  },
  {
    id: "consumer",
    number: "05",
    title: "Consumer",
    homeTitle: "Consumer Brands",
    shortDescription:
      "High-energy, tactile exhibition environments built to drive product discovery, sampling, and memorable brand interaction.",
    requirements: [
      "Durable high-traffic counters, shelving, and demo bars",
      "Modular display bays for multi-SKU product storytelling",
      "Fast turnaround setup and adaptable regional footprints",
    ],
    designApproach:
      "Inviting open-front architecture, rhythmic display niches, and bold focal framing that draw aisle footfall effortlessly.",
    image: "/images/services/service-execution.jpg",
    imageAlt: "Consumer brand exhibition stand with illuminated product shelving",
  },
  {
    id: "lifestyle",
    number: "06",
    title: "Lifestyle",
    homeTitle: "Lifestyle & Luxury",
    shortDescription:
      "Atmosphere-led spatial pavilions crafted with refined textures, warm lighting, and unhurried experiential pacing.",
    requirements: [
      "Curated sensory vignettes and editorial product staging",
      "Refined upholstery, natural stone textures, and warm brass trim",
      "Discreet storage preserving clean gallery sightlines",
    ],
    designApproach:
      "Domestic warmth meets architectural restraint—using layered lighting, fluted wood, and textured plaster to invite lingering engagement.",
    image: "/images/projects/concept-solstice-gallery.jpg",
    imageAlt: "Lifestyle exhibition pavilion with warm textured walls and stone bar",
  },
  {
    id: "luxury",
    number: "07",
    title: "Luxury",
    homeTitle: "Startups & Emerging Brands",
    shortDescription:
      "Gallery-grade vitrines, rarefied material finishes, and bespoke architectural framing worthy of flagship luxury houses.",
    requirements: [
      "High-security low-iron museum glass display vitrines",
      "95+ CRI precision accent lighting for fine craftsmanship",
      "Flawless mitered joinery and custom metallic patinas",
    ],
    designApproach:
      "Monumental minimalism—generous negative space, quiet architectural rhythm, and elevated material authenticity.",
    image: "/images/industries/ind-luxury.jpg",
    imageAlt: "Luxury exhibition pavilion with champagne brass vitrines and stone arches",
  },
  {
    id: "real-estate",
    number: "08",
    title: "Real Estate",
    homeTitle: "Real Estate",
    shortDescription:
      "Architectural pavilions centered around illuminated masterplan scale models, material libraries, and investor briefing rooms.",
    requirements: [
      "Custom plinths engineered for heavy architectural scale models",
      "High-resolution digital presentation walls and private deal rooms",
      "Hospitality-oriented layout for extended buyer consultations",
    ],
    designApproach:
      "Sculptural stone and timber pavilions that mirror residential and commercial architectural quality on the exhibition floor.",
    image: "/images/industries/ind-realestate.jpg",
    imageAlt: "Real estate exhibition pavilion featuring architectural scale model display",
  },
];

// Homepage 8-industry grid items matching Section 7 exact labels
export const HOME_INDUSTRIES = [
  {
    id: "tech-innovation",
    title: "Technology & Innovation",
    subtitle: "Interactive demo pods & integrated AV monoliths",
    image: "/images/industries/ind-tech.jpg",
  },
  {
    id: "corporate-enterprise",
    title: "Corporate & Enterprise",
    subtitle: "Executive lounges & acoustic briefing suites",
    image: "/images/industries/ind-corporate.jpg",
  },
  {
    id: "consumer-brands",
    title: "Consumer Brands",
    subtitle: "Experiential showcases & high-traffic product bays",
    image: "/images/services/service-execution.jpg",
  },
  {
    id: "automotive",
    title: "Automotive",
    subtitle: "Load-rated stages & sculpted canopy lighting",
    image: "/images/industries/ind-automotive.jpg",
  },
  {
    id: "healthcare-pharma",
    title: "Healthcare & Pharma",
    subtitle: "Luminous clinical environments & consultation zones",
    image: "/images/industries/ind-healthcare.jpg",
  },
  {
    id: "lifestyle-luxury",
    title: "Lifestyle & Luxury",
    subtitle: "Museum-grade vitrines & sculptural material craft",
    image: "/images/industries/ind-luxury.jpg",
  },
  {
    id: "real-estate",
    title: "Real Estate",
    subtitle: "Masterplan model galleries & investor briefing lounges",
    image: "/images/industries/ind-realestate.jpg",
  },
  {
    id: "startups-emerging",
    title: "Startups & Emerging Brands",
    subtitle: "Agile modular booths with high architectural presence",
    image: "/images/projects/concept-kinetic-frame.jpg",
  },
];
