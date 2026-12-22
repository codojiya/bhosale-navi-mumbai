export type ProjectStatus = "ongoing" | "completed" | "upcoming";

export type ProjectCategory = "residential" | "mixed-use" | "institutional";

export type RegionName = "Navi Mumbai" | "Ratnagiri" | "Solapur" | "Sangli";

export interface Project {
  slug: string;
  name: string;
  alternateName?: string;
  status: ProjectStatus;
  category: ProjectCategory;
  locationLabel: string;
  locality: string;
  region: RegionName;
  state: "Maharashtra";
  image: string;
  imageAlt: string;
  summary: string;
  architecturalNote: string;
  featured?: boolean;
  inquiryNote: string;
}

export const projects: Project[] = [
  // ===================== ONGOING (6) =====================
  {
    slug: "cityopia-alta-vida",
    name: "Cityopia Alta Vida",
    status: "ongoing",
    category: "residential",
    locationLabel: "Panvel, Navi Mumbai",
    locality: "Panvel",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/ongoing/cityopia-alta-vida.webp",
    imageAlt:
      "Architectural aerial render of Cityopia Alta Vida multi-tower development in Panvel, Navi Mumbai",
    summary:
      "An ongoing multi-tower residential landmark in Panvel, Navi Mumbai, envisioned as a dynamic, landscape-framed urban community.",
    architecturalNote:
      "Positioned within the rapidly evolving Panvel growth corridor, Cityopia Alta Vida brings together vertical residential clusters and landscaped podium grounds designed for long-term livability.",
    featured: true,
    inquiryNote:
      "Verified floor plans, configurations, pricing, and MahaRERA registration details are shared directly upon enquiry.",
  },
  {
    slug: "shree-mangalmurti",
    name: "Shree Mangalmurti",
    status: "ongoing",
    category: "residential",
    locationLabel: "Kudave, Panvel",
    locality: "Kudave, Panvel",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/ongoing/shree-mangalmurti.webp",
    imageAlt:
      "Architectural aerial perspective of Shree Mangalmurti residential complex in Kudave, Panvel",
    summary:
      "An ongoing residential community nestled amidst green surrounds at Kudave, Panvel.",
    architecturalNote:
      "Planned as a calm cluster of contemporary mid-rise residential blocks arranged around internal courtyards and open tree cover.",
    featured: true,
    inquiryNote:
      "Connect with our sales office for current phase status, floor plans, specifications, and regulatory filings.",
  },
  {
    slug: "sai-chaityanya",
    name: "Sai Chaityanya",
    alternateName: "Sai Chaitanya",
    status: "ongoing",
    category: "mixed-use",
    locationLabel: "Ulwe, Navi Mumbai",
    locality: "Ulwe",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/ongoing/sai-chaityanya.webp",
    imageAlt:
      "Architectural elevation render of Sai Chaityanya building with ground-floor retail frontage in Ulwe, Navi Mumbai",
    summary:
      "An ongoing mixed-use development in Ulwe, Navi Mumbai, pairing contemporary residential elevations with ground-floor commercial frontage.",
    architecturalNote:
      "Framed with crisp white vertical portals and warm terracotta-toned horizontal bands, Sai Chaityanya contributes an orderly corner presence along Ulwe's growing streetscape.",
    featured: true,
    inquiryNote:
      "Reach out to confirm residential and retail space availability, floor plans, and statutory project documentation.",
  },
  {
    slug: "sai-prabhat",
    name: "Sai Prabhat",
    status: "ongoing",
    category: "residential",
    locationLabel: "Chiplun",
    locality: "Chiplun",
    region: "Ratnagiri",
    state: "Maharashtra",
    image: "/images/projects/ongoing/sai-prabhat.webp",
    imageAlt:
      "Architectural elevation render of Sai Prabhat residential development in Chiplun, Ratnagiri",
    summary:
      "An ongoing residential address in Chiplun, Ratnagiri district, continuing Bhosale Patekar Group's established Konkan footprint.",
    architecturalNote:
      "Designed for practical coastal-climate comfort with balanced natural ventilation, shaded openings, and clean modern proportions.",
    featured: true,
    inquiryNote:
      "Request the latest project briefing, layout plans, and statutory details directly from our Chiplun and Belapur team.",
  },
  {
    slug: "sai-mandir",
    name: "Sai Mandir",
    status: "ongoing",
    category: "residential",
    locationLabel: "Guhaghar",
    locality: "Guhaghar",
    region: "Ratnagiri",
    state: "Maharashtra",
    image: "/images/projects/ongoing/sai-mandir.webp",
    imageAlt:
      "Architectural elevation render of Sai Mandir development in Guhaghar, Ratnagiri",
    summary:
      "An ongoing development in the coastal town of Guhaghar, Ratnagiri district.",
    architecturalNote:
      "Extends our Konkan residential portfolio into Guhaghar, reflecting the group's focus on reliable engineering across emerging coastal towns.",
    featured: true,
    inquiryNote:
      "Submit an enquiry to receive verified details on configurations, project status, and site-visit coordination.",
  },
  {
    slug: "bhosale-bluebell",
    name: "Bhosale Bluebell",
    status: "ongoing",
    category: "residential",
    locationLabel: "Ulwe, Navi Mumbai",
    locality: "Ulwe",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/ongoing/bhosale-bluebell.webp",
    imageAlt:
      "Architectural elevation render of Bhosale Bluebell residential building in Ulwe, Navi Mumbai",
    summary:
      "An ongoing residential development carrying the Bhosale family signature in Ulwe, Navi Mumbai.",
    architecturalNote:
      "Builds upon more than a dozen delivered Bhosale residential addresses across Ulwe, emphasizing dependable execution and clean urban living.",
    featured: true,
    inquiryNote:
      "Enquire with our CBD Belapur office for brochure availability, floor plans, and current booking status.",
  },

  // ===================== UPCOMING (1) =====================
  {
    slug: "upper-kharghar-dharnagaon",
    name: "Upper Kharghar (Dharnagaon)",
    alternateName: "Dharnagaon",
    status: "upcoming",
    category: "residential",
    locationLabel: "Upper Kharghar (Dharnagaon), Navi Mumbai",
    locality: "Upper Kharghar (Dharnagaon)",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/upcoming/upper-kharghar-dharnagaon.webp",
    imageAlt:
      "Architectural elevation visual of the upcoming Upper Kharghar Dharnagaon development in Navi Mumbai",
    summary:
      "An upcoming landmark development planned for Upper Kharghar (Dharnagaon), blending contemporary urban design with multi-wing scale.",
    architecturalNote:
      "Set in one of Navi Mumbai's closely watched northern expansion corridors, this upcoming address represents the next chapter in Bhosale Patekar Group's long-term vision toward 10,000+ homes.",
    featured: true,
    inquiryNote:
      "This project is currently in the upcoming stage. Register your interest to be notified when official approvals, launch details, and brochures are released.",
  },

  // ===================== COMPLETED (26) =====================
  {
    slug: "bhakti-heights",
    name: "Bhakti Heights",
    status: "completed",
    category: "residential",
    locationLabel: "Ulwe, Navi Mumbai",
    locality: "Ulwe",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/completed/bhakti-heights.webp",
    imageAlt: "Bhakti Heights completed development in Ulwe, Navi Mumbai",
    summary:
      "A completed residential address in Ulwe, Navi Mumbai, reflecting Bhosale Patekar Group's commitment to dependable delivery.",
    architecturalNote:
      "Part of our established residential cluster in Ulwe, built around functional planning and durable facade detailing.",
    inquiryNote: "Completed project. Contact our corporate office for portfolio records or resale/general enquiries.",
  },
  {
    slug: "bhakti-aura",
    name: "Bhakti Aura",
    status: "completed",
    category: "residential",
    locationLabel: "Ulwe, Navi Mumbai",
    locality: "Ulwe",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/completed/bhakti-aura.webp",
    imageAlt: "Bhakti Aura completed development in Ulwe, Navi Mumbai",
    summary:
      "A completed residential building in Ulwe, Navi Mumbai, forming part of the Bhakti series delivered by the group.",
    architecturalNote:
      "Designed for day-to-day urban comfort within Ulwe's well-connected residential grid.",
    inquiryNote: "Completed project. Reach out for institutional references or portfolio information.",
  },
  {
    slug: "vishalgad",
    name: "Vishalgad",
    status: "completed",
    category: "residential",
    locationLabel: "Kamothe, Navi Mumbai",
    locality: "Kamothe",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/completed/vishalgad.webp",
    imageAlt: "Vishalgad completed development in Kamothe, Navi Mumbai",
    summary:
      "A completed residential landmark in Kamothe, Navi Mumbai, contributing to the group's enduring presence along the Sion-Panvel corridor.",
    architecturalNote:
      "Paired with sister development Pratapgad in Kamothe, highlighting consistent structural standards and neighbourhood scale.",
    inquiryNote: "Completed project. Contact us for corporate portfolio information.",
  },
  {
    slug: "pratapgad",
    name: "Pratapgad",
    status: "completed",
    category: "residential",
    locationLabel: "Kamothe, Navi Mumbai",
    locality: "Kamothe",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/completed/pratapgad.webp",
    imageAlt: "Pratapgad completed development in Kamothe, Navi Mumbai",
    summary:
      "A completed residential address in Kamothe, Navi Mumbai, exemplifying Bhosale Patekar Group's steady delivery record.",
    architecturalNote:
      "Complements Vishalgad within Kamothe's established residential node.",
    inquiryNote: "Completed project. Contact us for portfolio details.",
  },
  {
    slug: "tapaswi-aradhana",
    name: "Tapaswi Aradhana",
    status: "completed",
    category: "residential",
    locationLabel: "Kharghar, Navi Mumbai",
    locality: "Kharghar",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/completed/tapaswi-aradhana.webp",
    imageAlt: "Tapaswi Aradhana completed development in Kharghar, Navi Mumbai",
    summary:
      "A completed residential development in Kharghar, one of Navi Mumbai's premier planned nodes.",
    architecturalNote:
      "Demonstrates the group's delivery across mature residential pockets of Kharghar prior to our upcoming Upper Kharghar horizon.",
    inquiryNote: "Completed project. Contact us for portfolio details.",
  },
  {
    slug: "bhosale-tulip",
    name: "Bhosale Tulip",
    status: "completed",
    category: "residential",
    locationLabel: "Ulwe, Navi Mumbai",
    locality: "Ulwe",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/completed/bhosale-tulip.webp",
    imageAlt: "Bhosale Tulip completed residential development in Ulwe, Navi Mumbai",
    summary:
      "A completed residential address in Ulwe, Navi Mumbai, part of the group's signature botanical series.",
    architecturalNote:
      "Created for cohesive community living with balanced daylighting and orderly architectural proportions.",
    inquiryNote: "Completed project. Contact us for corporate references.",
  },
  {
    slug: "bhosale-orchid",
    name: "Bhosale Orchid",
    status: "completed",
    category: "residential",
    locationLabel: "Ulwe, Navi Mumbai",
    locality: "Ulwe",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/completed/bhosale-orchid.webp",
    imageAlt: "Bhosale Orchid completed residential development in Ulwe, Navi Mumbai",
    summary:
      "A completed residential building in Ulwe, Navi Mumbai, within the established Bhosale residential collection.",
    architecturalNote:
      "Reflects pragmatic residential engineering and long-term material durability.",
    inquiryNote: "Completed project. Contact us for corporate references.",
  },
  {
    slug: "mahalaxmi-residency",
    name: "Mahalaxmi Residency",
    status: "completed",
    category: "residential",
    locationLabel: "Chiplun, Ratnagiri",
    locality: "Chiplun",
    region: "Ratnagiri",
    state: "Maharashtra",
    image: "/images/projects/completed/mahalaxmi-residency.webp",
    imageAlt: "Mahalaxmi Residency completed residential development in Chiplun, Ratnagiri",
    summary:
      "A completed residential development in Chiplun, Ratnagiri district.",
    architecturalNote:
      "Strengthened Bhosale Patekar Group's roots in the Konkan region alongside Sai Prime and Sai Siddhi.",
    inquiryNote: "Completed project. Contact us for regional portfolio details.",
  },
  {
    slug: "sai-prime",
    name: "Sai Prime",
    status: "completed",
    category: "residential",
    locationLabel: "Chiplun, Ratnagiri",
    locality: "Chiplun",
    region: "Ratnagiri",
    state: "Maharashtra",
    image: "/images/projects/completed/sai-prime.webp",
    imageAlt: "Sai Prime completed residential development in Chiplun, Ratnagiri",
    summary:
      "A completed residential address in Chiplun, Ratnagiri district.",
    architecturalNote:
      "Engineered for regional families seeking dependable construction standards in Chiplun.",
    inquiryNote: "Completed project. Contact us for portfolio details.",
  },
  {
    slug: "sai-sangam",
    name: "Sai Sangam",
    status: "completed",
    category: "residential",
    locationLabel: "Ulwe, Navi Mumbai",
    locality: "Ulwe",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/completed/sai-sangam.webp",
    imageAlt: "Sai Sangam completed residential development in Ulwe, Navi Mumbai",
    summary:
      "A completed residential development in Ulwe, Navi Mumbai.",
    architecturalNote:
      "Part of the group's broad track record shaping Ulwe's residential fabric.",
    inquiryNote: "Completed project. Contact us for portfolio details.",
  },
  {
    slug: "bhosale-marigold",
    name: "Bhosale Marigold",
    status: "completed",
    category: "residential",
    locationLabel: "Ulwe, Navi Mumbai",
    locality: "Ulwe",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/completed/bhosale-marigold.webp",
    imageAlt: "Bhosale Marigold completed residential development in Ulwe, Navi Mumbai",
    summary:
      "A completed residential address in Ulwe, Navi Mumbai, part of the group's delivered Bhosale series.",
    architecturalNote:
      "Built with emphasis on practical layouts and consistent construction quality.",
    inquiryNote: "Completed project. Contact us for portfolio details.",
  },
  {
    slug: "bhosale-lotus",
    name: "Bhosale Lotus",
    status: "completed",
    category: "residential",
    locationLabel: "Ulwe, Navi Mumbai",
    locality: "Ulwe",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/completed/bhosale-lotus.webp",
    imageAlt: "Bhosale Lotus completed residential development in Ulwe, Navi Mumbai",
    summary:
      "A completed residential building in Ulwe, Navi Mumbai.",
    architecturalNote:
      "Delivered as part of our sustained commitment to Ulwe's residential growth.",
    inquiryNote: "Completed project. Contact us for portfolio details.",
  },
  {
    slug: "bhosale-cosmos",
    name: "Bhosale Cosmos",
    status: "completed",
    category: "residential",
    locationLabel: "Ulwe, Navi Mumbai",
    locality: "Ulwe",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/completed/bhosale-cosmos.webp",
    imageAlt: "Bhosale Cosmos completed residential development in Ulwe, Navi Mumbai",
    summary:
      "A completed residential building in Ulwe, Navi Mumbai.",
    architecturalNote:
      "Adds to the Bhosale family of delivered addresses known for clarity and trust.",
    inquiryNote: "Completed project. Contact us for portfolio details.",
  },
  {
    slug: "bhosale-palash",
    name: "Bhosale Palash",
    status: "completed",
    category: "residential",
    locationLabel: "Ulwe, Navi Mumbai",
    locality: "Ulwe",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/completed/bhosale-palash.webp",
    imageAlt: "Bhosale Palash completed residential development in Ulwe, Navi Mumbai",
    summary:
      "A completed residential address in Ulwe, Navi Mumbai.",
    architecturalNote:
      "Represents the disciplined, repeat execution that anchors our reputation in Ulwe.",
    inquiryNote: "Completed project. Contact us for portfolio details.",
  },
  {
    slug: "bhosale-jasmine",
    name: "Bhosale Jasmine",
    status: "completed",
    category: "residential",
    locationLabel: "Ulwe, Navi Mumbai",
    locality: "Ulwe",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/completed/bhosale-jasmine.webp",
    imageAlt: "Bhosale Jasmine completed residential development in Ulwe, Navi Mumbai",
    summary:
      "A completed residential development in Ulwe, Navi Mumbai.",
    architecturalNote:
      "Part of our extensive portfolio of completed urban residences across Navi Mumbai.",
    inquiryNote: "Completed project. Contact us for portfolio details.",
  },
  {
    slug: "bhosale-daffodil",
    name: "Bhosale Daffodil",
    status: "completed",
    category: "residential",
    locationLabel: "Ulwe, Navi Mumbai",
    locality: "Ulwe",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/completed/bhosale-daffodil.webp",
    imageAlt: "Bhosale Daffodil completed residential development in Ulwe, Navi Mumbai",
    summary:
      "A completed residential building in Ulwe, Navi Mumbai.",
    architecturalNote:
      "Conceived for long-term family comfort and enduring civic character.",
    inquiryNote: "Completed project. Contact us for portfolio details.",
  },
  {
    slug: "bhosale-iris",
    name: "Bhosale Iris",
    status: "completed",
    category: "residential",
    locationLabel: "Ulwe, Navi Mumbai",
    locality: "Ulwe",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/completed/bhosale-iris.webp",
    imageAlt: "Bhosale Iris completed residential development in Ulwe, Navi Mumbai",
    summary:
      "A completed residential address in Ulwe, Navi Mumbai.",
    architecturalNote:
      "Delivered with consistent attention to build quality and residential usability.",
    inquiryNote: "Completed project. Contact us for portfolio details.",
  },
  {
    slug: "bhosale-honesty",
    name: "Bhosale Honesty",
    status: "completed",
    category: "residential",
    locationLabel: "Ulwe, Navi Mumbai",
    locality: "Ulwe",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/completed/bhosale-honesty.webp",
    imageAlt: "Bhosale Honesty completed residential development in Ulwe, Navi Mumbai",
    summary:
      "A completed residential development in Ulwe, Navi Mumbai, named for one of the group's founding principles.",
    architecturalNote:
      "Exemplifies the transparency and execution ethic carried across Bhosale Patekar Group's portfolio since 2003.",
    inquiryNote: "Completed project. Contact us for portfolio details.",
  },
  {
    slug: "sai-siddhi",
    name: "Sai Siddhi",
    status: "completed",
    category: "residential",
    locationLabel: "Chiplun, Ratnagiri",
    locality: "Chiplun",
    region: "Ratnagiri",
    state: "Maharashtra",
    image: "/images/projects/completed/sai-siddhi.webp",
    imageAlt: "Sai Siddhi completed residential development in Chiplun, Ratnagiri",
    summary:
      "A completed residential development in Chiplun, Ratnagiri district.",
    architecturalNote:
      "Deepens the group's track record of quality housing in the Konkan corridor.",
    inquiryNote: "Completed project. Contact us for portfolio details.",
  },
  {
    slug: "bhosale-bluestar",
    name: "Bhosale Bluestar",
    status: "completed",
    category: "residential",
    locationLabel: "Ulwe, Navi Mumbai",
    locality: "Ulwe",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/completed/bhosale-bluestar.webp",
    imageAlt: "Bhosale Bluestar completed residential development in Ulwe, Navi Mumbai",
    summary:
      "A completed residential landmark in Ulwe, Navi Mumbai.",
    architecturalNote:
      "Contributes to our strong foundation of delivered residences across Ulwe sectors.",
    inquiryNote: "Completed project. Contact us for portfolio details.",
  },
  {
    slug: "bhosale-carnation",
    name: "Bhosale Carnation",
    status: "completed",
    category: "residential",
    locationLabel: "Ulwe, Navi Mumbai",
    locality: "Ulwe",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/completed/bhosale-carnation.webp",
    imageAlt: "Bhosale Carnation completed residential development in Ulwe, Navi Mumbai",
    summary:
      "A completed residential development in Ulwe, Navi Mumbai.",
    architecturalNote:
      "Part of the botanical-named residential portfolio built for steady urban living.",
    inquiryNote: "Completed project. Contact us for portfolio details.",
  },
  {
    slug: "parvati-apartment",
    name: "Parvati Apartment",
    status: "completed",
    category: "residential",
    locationLabel: "Ulwe, Navi Mumbai",
    locality: "Ulwe",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/completed/parvati-apartment.webp",
    imageAlt: "Parvati Apartment completed residential building in Ulwe, Navi Mumbai",
    summary:
      "A completed residential apartment building in Ulwe, Navi Mumbai.",
    architecturalNote:
      "Delivered with an emphasis on efficient residential footprints and lasting construction integrity.",
    inquiryNote: "Completed project. Contact us for portfolio details.",
  },
  {
    slug: "savita-villa",
    name: "Savita Villa",
    status: "completed",
    category: "residential",
    locationLabel: "Ulwe, Navi Mumbai",
    locality: "Ulwe",
    region: "Navi Mumbai",
    state: "Maharashtra",
    image: "/images/projects/completed/savita-villa.webp",
    imageAlt: "Savita Villa completed residential development in Ulwe, Navi Mumbai",
    summary:
      "A completed residential development in Ulwe, Navi Mumbai.",
    architecturalNote:
      "Adds intimate villa-scale residential character to our Navi Mumbai completed record.",
    inquiryNote: "Completed project. Contact us for portfolio details.",
  },
  {
    slug: "sambhuraje-apartment",
    name: "Sambhuraje Apartment",
    status: "completed",
    category: "residential",
    locationLabel: "Jaat, Sangli",
    locality: "Jaat",
    region: "Sangli",
    state: "Maharashtra",
    image: "/images/projects/completed/sambhuraje-apartment.webp",
    imageAlt: "Sambhuraje Apartment completed residential development in Jaat, Sangli",
    summary:
      "A completed residential apartment development in Jaat, Sangli district.",
    architecturalNote:
      "Extends Bhosale Patekar Group's architectural presence into Western Maharashtra's Sangli district.",
    inquiryNote: "Completed project. Contact us for portfolio details.",
  },
  {
    slug: "shree-ganesh",
    name: "Shree Ganesh",
    status: "completed",
    category: "residential",
    locationLabel: "Sangola, Solapur",
    locality: "Sangola",
    region: "Solapur",
    state: "Maharashtra",
    image: "/images/projects/completed/shree-ganesh.webp",
    imageAlt: "Shree Ganesh completed residential development in Sangola, Solapur",
    summary:
      "A completed residential development in Sangola, Solapur district.",
    architecturalNote:
      "Anchors the group's residential work in Solapur district alongside our educational CSR commitment.",
    inquiryNote: "Completed project. Contact us for portfolio details.",
  },
  {
    slug: "laxmidevi-school-and-college",
    name: "Laxmidevi School & College",
    status: "completed",
    category: "institutional",
    locationLabel: "Sangola, Solapur",
    locality: "Sangola",
    region: "Solapur",
    state: "Maharashtra",
    image: "/images/projects/completed/laxmidevi-school-and-college.webp",
    imageAlt:
      "Laxmidevi School and College brick-and-concrete institutional campus in Sangola, Solapur",
    summary:
      "A completed educational campus developed in Sangola, Solapur district, advancing access to foundational and higher learning.",
    architecturalNote:
      "Clad in warm exposed brickwork and crisp horizontal concrete bands around a shaded entrance court, the campus is part of Bhosale Patekar Group's CSR vision—expanding toward higher studies in engineering, architecture, and industrial training.",
    featured: true,
    inquiryNote:
      "Institutional & CSR landmark developed by Bhosale Patekar Group. Contact our corporate office for community partnership enquiries.",
  },
];

export const ongoingProjects = projects.filter((p) => p.status === "ongoing");
export const completedProjects = projects.filter((p) => p.status === "completed");
export const upcomingProjects = projects.filter((p) => p.status === "upcoming");

export const allRegions = Array.from(new Set(projects.map((p) => p.region)));

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getRelatedProjects(project: Project, limit = 3): Project[] {
  const sameRegion = projects.filter(
    (p) => p.slug !== project.slug && p.region === project.region
  );
  const sameStatus = projects.filter(
    (p) =>
      p.slug !== project.slug &&
      p.region !== project.region &&
      p.status === project.status
  );
  return [...sameRegion, ...sameStatus].slice(0, limit);
}

export const statusMeta: Record<
  ProjectStatus,
  { label: string; shortLabel: string; description: string }
> = {
  ongoing: {
    label: "Ongoing Development",
    shortLabel: "Ongoing",
    description:
      "Active developments across Navi Mumbai and Konkan embodying our commitment to dynamic, enduring spaces.",
  },
  completed: {
    label: "Completed Landmark",
    shortLabel: "Completed",
    description:
      "Delivered addresses standing as a testament to our unwavering focus on quality and reliability since 2003.",
  },
  upcoming: {
    label: "Upcoming Horizon",
    shortLabel: "Upcoming",
    description:
      "Planned landmarks blending contemporary architecture with strategic emerging corridors.",
  },
};
