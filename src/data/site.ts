import { z } from "zod";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.replace(/\/+$/, "")}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL.replace(/\/+$/, "")}`
    : "https://bhosale-navi-mumbai.vercel.app");

export const company = {
  name: "Bhosale Patekar Group",
  shortName: "BPG",
  legalName: "Bhosale Patekar Group",
  tagline: "Innovating Today, Inspiring Tomorrow",
  foundedYear: 2003,
  yearsActiveLabel: "22+",
  directorsExperienceLabel: "25+",
  futureGoalHomes: "10,000+",
  engineeredBy: {
    name: "Mindlooms",
    url: "https://mindlooms.in",
  },
  email: "info@bhosalepatekargroup.com",
  phoneDisplay: "+91 70282 44344",
  phoneHref: "tel:+917028244344",
  whatsappNumber: "918591348123",
  whatsappHref: (message = "Hello, I would like to enquire about Bhosale Patekar Group developments.") =>
    `https://api.whatsapp.com/send?phone=918591348123&text=${encodeURIComponent(message)}`,
  address: {
    line1: "Office No. 206 / 207 / 208, V Times Square",
    line2: "Plot No. 3, Sector No. 15, Above Reliance Digital Gallery",
    city: "CBD Belapur, Navi Mumbai",
    state: "Maharashtra",
    postalCode: "400614",
    country: "India",
    countryCode: "IN",
    full: "Office No. 206 / 207 / 208, V Times Square, Plot No. 3, Sector No. 15, Above Reliance Digital Gallery, CBD Belapur, Navi Mumbai - 400614, Maharashtra, India",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7544.374153953075!2d73.0337174!3d19.0114764!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c3abc34c5f53%3A0x154614d9b87dca5c!2sV%20Times%20Square%2C%20Palm%20Beach%20Rd%2C%20Sector%2015%2C%20CBD%20Belapur%2C%20Navi%20Mumbai%2C%20Maharashtra%20400614!5e0!3m2!1sen!2sin!4v1732713649815!5m2!1sen!2sin",
    coordinates: {
      latitude: 19.0114764,
      longitude: 73.0337174,
    },
  },
  summary:
    "Founded in 2003 by Shri Babasaheb Mahadev Bhosale and Shri Prashant Prabhakar Patekar, Bhosale Patekar Group is a Navi Mumbai-based real estate developer and civil contracting group with residential, commercial, institutional, and healthcare developments across Navi Mumbai, Ratnagiri, Solapur, and Sangli.",
  vision:
    "To elevate the lives of every individual we connect with, contributing to the creation of a better world for all.",
  mission:
    "To set exceptional benchmarks in the world of real estate through innovative technology and unwavering commitment to quality.",
  regions: [
    {
      name: "Navi Mumbai",
      district: "Thane & Raigad",
      corridors: ["CBD Belapur (HQ)", "Ulwe", "Panvel", "Kudave", "Kharghar", "Kamothe"],
      description:
        "Our primary development corridor, spanning our corporate headquarters in CBD Belapur and over two dozen completed, ongoing, and upcoming addresses across Ulwe, Panvel, Kharghar, and Kamothe.",
    },
    {
      name: "Ratnagiri",
      district: "Konkan",
      corridors: ["Chiplun", "Guhaghar"],
      description:
        "Coastal and regional communities across Chiplun and Guhaghar, encompassing residential landmarks alongside our healthcare CSR contribution, Aparant Hospital.",
    },
    {
      name: "Solapur",
      district: "Western Maharashtra",
      corridors: ["Sangola"],
      description:
        "Residential and educational infrastructure in Sangola, anchored by Laxmidevi School & College—expanding toward higher study in engineering, architecture, and industrial training.",
    },
    {
      name: "Sangli",
      district: "Western Maharashtra",
      corridors: ["Jaat"],
      description:
        "Enduring residential architecture extending our commitment to transparent delivery and structural craft into Sangli district.",
    },
  ],
  collaborations: ["AWHO", "BARC", "AFNHB", "CIDCO"],
  diversifiedSectors: [
    "Residential Developments",
    "Commercial Spaces",
    "Schools & Colleges",
    "Hospitals",
    "Garments Factory",
  ],
} as const;

export const portfolioMetrics = [
  {
    id: "delivered",
    label: "Projects Delivered",
    value: "9,27,500",
    numericValue: 927500,
    unit: "Sq. Ft.",
    note: "Verified legacy development record",
  },
  {
    id: "ongoing-upcoming",
    label: "Ongoing & Upcoming",
    value: "24,11,900",
    numericValue: 2411900,
    unit: "Sq. Ft.",
    note: "Active and planned pipeline",
  },
  {
    id: "civil-contracting",
    label: "Civil Contracting",
    value: "12,90,000",
    numericValue: 1290000,
    unit: "Sq. Ft.",
    note: "Executed as JV & civil contractors",
  },
  {
    id: "total-portfolio",
    label: "Total Portfolio",
    value: "57",
    numericValue: 57,
    unit: "Projects",
    note: "Across residential, commercial & civic works",
  },
] as const;

export const heroSlides = [
  {
    eyebrow: "01 — Architectural Stewardship",
    headline: "Innovating Today,",
    italic: "Inspiring Tomorrow.",
    subcopy:
      "Over two decades of residential, commercial, and civic engineering across Navi Mumbai, Ratnagiri, Solapur, and Sangli.",
    image: "/images/editorial/hero-architecture.webp",
    imageAlt:
      "Conceptual architectural facade study in warm limestone, dark bronze louvers, and recessed greenery at dusk",
    imageCaption: "Architectural study · Conceptual brand imagery",
    ctaLabel: "Explore Portfolio",
    ctaHref: "/projects",
  },
  {
    eyebrow: "02 — Refined Living",
    headline: "Innovating Lifestyles,",
    italic: "Inspiring Happiness.",
    subcopy:
      "Thoughtfully planned living spaces designed for light, permanence, and multi-generational comfort.",
    image: "/images/editorial/hero-interiors.webp",
    imageAlt:
      "Conceptual minimalist living pavilion interior with honed travertine stone floors and bronze-framed glazing",
    imageCaption: "Interior material study · Conceptual brand imagery",
    ctaLabel: "Ongoing Developments",
    ctaHref: "/projects/ongoing",
  },
] as const;

export const leaders = [
  {
    slug: "babasaheb-mahadev-bhosale",
    name: "Shri Babasaheb Mahadev Bhosale",
    role: "Founder & Director (CMD)",
    image: "/images/leadership/babasaheb-mahadev-bhosale.webp",
    summary:
      "Visionary founder known for unwavering principles, a keen eye for construction quality, and a people-centric approach to urban community building.",
    bio: [
      "Shri Babasaheb Mahadev Bhosale is a man of unwavering principles and the visionary founder behind the Bhosale Patekar Group. Known for his keen eye for quality, he has steered the group to remarkable success with a people-centric approach that has propelled the company forward since its founding in 2003.",
      "His relentless dedication to building the group and serving the community has yielded profound results—extending beyond housing into schools, healthcare, and institutional civil works—driving the group's holistic progress.",
      "Honoured at the Lokmat Corporate Excellence Awards 2018 and recognized by the Business Leadership League, he embodies the spirit of delivering tomorrow's promises today, refusing to rest until excellence is achieved.",
    ],
  },
  {
    slug: "prashant-prabhakar-patekar",
    name: "Shri Prashant Prabhakar Patekar",
    role: "Co-Founder & Director",
    image: "/images/leadership/prashant-prabhakar-patekar.webp",
    summary:
      "Strategic co-founder instilling a culture of integrity, transparency, and market foresight across emerging Maharashtra corridors.",
    bio: [
      "Shri Prashant Prabhakar Patekar is the composed, strategic visionary co-leading the Bhosale Patekar Group. He has seamlessly infused the organization with a culture of integrity, transparency, and relentless discipline.",
      "His unwavering commitment to excellence has become the defining identity of the group. Leading key initiatives with remarkable foresight, he excels in identifying untapped opportunities in emerging markets and guiding the group's regional expansion across Navi Mumbai and Western Maharashtra.",
      "His enterprising spirit and strategic insight make him a dynamic force, continually advancing how the group plans, engineers, and delivers enduring urban communities.",
    ],
  },
] as const;

export const awards = [
  {
    id: "lokmat-certificate-2018",
    title: "Lokmat Corporate Excellence Award",
    year: "2018",
    category: "Excellence in Real Estate — Citation",
    presenter: "Lokmat Media Group",
    recipient: "Mr. Babasaheb Bhosale, CMD, Bhosale Group",
    venue: "Four Seasons Hotel, Worli, Mumbai",
    date: "10 March 2018",
    description:
      "Honoured by Maharashtra's leading newspaper for Excellence in Real Estate, recognizing quality execution and community trust.",
    image: "/images/awards/lokmat-certificate-2018.webp",
    imageAlt:
      "Lokmat Corporate Excellence Awards 2018 citation presented to Mr. Babasaheb Bhosale for Excellence in Real Estate",
  },
  {
    id: "lokmat-trophy-2018",
    title: "Lokmat Corporate Excellence Trophy",
    year: "2018",
    category: "Excellence in Real Estate — Trophy",
    presenter: "Lokmat Media Group",
    recipient: "Mr. Babasaheb Bhosale, CMD, Bhosale Group",
    venue: "Four Seasons Hotel, Worli, Mumbai",
    date: "10 March 2018",
    description:
      "Accompanying architectural crystal and cobalt trophy celebrating sustained contribution to Navi Mumbai and Maharashtra real estate.",
    image: "/images/awards/lokmat-trophy-2018.webp",
    imageAlt:
      "Lokmat Corporate Excellence Awards 2018 crystal trophy awarded to Mr. Babasaheb Bhosale",
  },
  {
    id: "bcn-award-2022",
    title: "BCN Corporate Excellence Award",
    year: "2022",
    category: "Best Emerging Project of the Year (Affordable Housing)",
    presenter: "Brand Connect Network Pvt. Ltd.",
    recipient: "Bhosale Patekar Group",
    venue: "Maharashtra",
    date: "2022",
    description:
      "Recognized for delivering thoughtfully designed, accessible residential developments without compromising engineering discipline.",
    image: "/images/awards/bcn-award-2022.webp",
    imageAlt:
      "BCN Corporate Excellence Award 2022 plaque presented to Bhosale Patekar Group",
  },
  {
    id: "bll-tribute-excellence",
    title: "BLL Tribute to Excellence",
    year: "Recognition",
    category: "Leadership & Industry Contribution",
    presenter: "Business Leadership League",
    recipient: "Mr. Babasaheb Mahadev Bhosale, CMD",
    venue: "India",
    date: "Verified Recognition",
    description:
      "Conferred by the Business Leadership League in recognition of exemplary leadership and contribution to the built environment.",
    image: "/images/awards/bll-tribute-excellence.webp",
    imageAlt:
      "Business Leadership League Tribute to Excellence citation for Mr. Babasaheb Mahadev Bhosale",
  },
] as const;

export const jvPartners = {
  ongoing: [
    { company: "Hiranandani", projects: "2", scope: "Ongoing JV / Civil Contracting" },
  ],
  completed: [
    { company: "Concrete Builders", projects: "1", scope: "Completed Civil Contracting" },
    { company: "Kamdhenu", projects: "4", scope: "Completed JV / Civil Contracting" },
    {
      company: "Shankar Parvati Complex",
      projects: "1 (27 Wings)",
      scope: "Large-Scale Complex Execution",
    },
    { company: "Pyramid", projects: "1", scope: "Completed Civil Contracting" },
  ],
} as const;

export const testimonials = [
  {
    id: "rajesh-deshmukh",
    quote:
      "Bhosale Patekar Group made my dream of owning a commercial space a reality. Their attention to detail and commitment to quality exceeded my expectations. From planning to execution, they were professional and transparent, making the entire process seamless. I highly recommend them to anyone looking for a reliable real estate partner.",
    author: "Rajesh Deshmukh",
    role: "Business Owner",
    context: "Commercial Space Client",
  },
] as const;

export const csrInitiatives = {
  headline: "Building Beyond Boundaries: Education & Healthcare",
  intro:
    "At Bhosale Patekar Group, education and community well-being form the foundation for a stronger future. Our responsibility extends past residences and commercial spaces into institutions that serve generations.",
  image: "/images/csr/education-and-hospital.webp",
  imageAlt:
    "Students reading together and Aparant Hospital developed by Bhosale Patekar Group in Chiplun",
  initiatives: [
    {
      title: "School Development — Sangola, Solapur",
      description:
        "Developed Laxmidevi School & College at Sangola in Solapur district to widen access to quality foundational learning, resources, and academic support.",
    },
    {
      title: "Higher Education Expansion",
      description:
        "Expanding into a dedicated college for higher study in engineering, architecture, and industrial training—equipping the next generation of builders and professionals.",
    },
    {
      title: "Healthcare — Chiplun, Ratnagiri",
      description:
        "Developed Aparant Hospital at Chiplun in Ratnagiri district, bringing vital medical infrastructure closer to families across the Konkan belt.",
    },
  ],
} as const;

export const timelineMilestones = [
  {
    period: "2003",
    title: "Foundation of Bhosale Patekar Group",
    description:
      "Shri Babasaheb Mahadev Bhosale and Shri Prashant Prabhakar Patekar establish the group with a guiding ethic of structural integrity, transparent dealings, and enduring value.",
  },
  {
    period: "2000s–2010s",
    title: "Civil Contracting & Institutional Trust",
    description:
      "Collaborated across construction teams and government/institutional bodies including AWHO, BARC, AFNHB, and CIDCO—executing 12,90,000 sq. ft. as JV and civil contractors including multi-wing developments.",
  },
  {
    period: "Regional Expansion",
    title: "Navi Mumbai, Konkan & Western Maharashtra",
    description:
      "Delivered 26 verified landmark projects spanning Ulwe, Kamothe, Kharghar, Chiplun, Sangola, and Jaat—growing alongside social infrastructure including Laxmidevi School & College and Aparant Hospital.",
  },
  {
    period: "2018",
    title: "Lokmat Corporate Excellence Award",
    description:
      "Honoured for Excellence in Real Estate at Four Seasons Hotel, Worli, Mumbai, recognizing the group's discipline in delivery and community trust.",
  },
  {
    period: "2022",
    title: "BCN Corporate Excellence Award",
    description:
      "Awarded Best Emerging Project of the Year (Affordable Housing) by Brand Connect Network Pvt. Ltd., affirming quality at accessible urban scales.",
  },
  {
    period: "Present & Horizon",
    title: "24,11,900 Sq. Ft. Active Pipeline",
    description:
      "Executing 6 ongoing developments across Panvel, Kudave, Ulwe, Chiplun, and Guhaghar alongside Hiranandani JV works, planning Upper Kharghar (Dharnagaon), and working toward a five-year vision of 10,000+ homes.",
  },
] as const;

export const buyerFaqs = [
  {
    question: "Where is Bhosale Patekar Group headquartered?",
    answer:
      "Our corporate office is located at Office No. 206 / 207 / 208, V Times Square, Plot No. 3, Sector No. 15, Above Reliance Digital Gallery, CBD Belapur, Navi Mumbai - 400614, Maharashtra, India.",
  },
  {
    question: "Which regions does Bhosale Patekar Group develop projects in?",
    answer:
      "We develop residential, commercial, and institutional projects across Navi Mumbai (Ulwe, Panvel, Kudave, Kharghar, Kamothe), Ratnagiri district (Chiplun, Guhaghar), Solapur district (Sangola), and Sangli district (Jaat).",
  },
  {
    question: "When was Bhosale Patekar Group founded and who are its directors?",
    answer:
      "Bhosale Patekar Group was founded in 2003 by Shri Babasaheb Mahadev Bhosale (Founder & Director, CMD) and Shri Prashant Prabhakar Patekar (Co-Founder & Director), bringing over 25 years of combined industry experience.",
  },
  {
    question: "How can I request a project brochure, floor plan, or RERA registration details?",
    answer:
      "Because regulatory filings, unit availability, and brochures vary by development and phase, submit a project-specific enquiry from any project page or call +91 70282 44344 / email info@bhosalepatekargroup.com for the latest verified documentation directly from our sales team.",
  },
  {
    question: "Does Bhosale Patekar Group undertake civil contracting and joint venture projects?",
    answer:
      "Yes. Alongside our own developments, we have delivered 12,90,000 sq. ft. as JV and civil contractors—including projects associated with Hiranandani, Kamdhenu, Concrete Builders, Pyramid, and the 27-wing Shankar Parvati Complex—and have collaborated with organizations such as AWHO, BARC, AFNHB, and CIDCO.",
  },
] as const;

export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Legacy", href: "/legacy" },
  { label: "Awards", href: "/awards" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
] as const;

export const projectStatusSchema = z.enum(["ongoing", "completed", "upcoming"]);
