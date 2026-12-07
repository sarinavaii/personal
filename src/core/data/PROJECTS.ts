export type ProjectId =
    | "empire-club"
    | "deadinv"
    | "platin"
    | "bonyad-maskan"
    | "rasad"
    | "meymed"
    | "bordar-plus"
    | "cyberno-club"
    | "eskan-iran"
    | "mazpaper";

export type Project = {
    id: ProjectId;
    title: string;
    category: string;
    /** One-line evidence for cards: scope + outcome, no process talk. */
    evidence: string;
    description: string;
    /** Omitted for private or NDA work that has no public destination. */
    website?: string;
    gallery: string[];
    /** Only set where the project record supports it — no invented titles. */
    role?: string;
    period?: string;
    stack?: string[];
    /** Concrete results, shown as a numbered list on the project page. */
    outcomes?: string[];
};

export const PROJECTS: Project[] = [
    {
        id: "empire-club",
        title: "Empire Club of Canada",
        category: "Membership platform",
        evidence: "Member renewals, exclusive content, and event ticketing for a Canadian speakers' forum.",
        description:
            "Built a member platform for one of Canada's oldest and most distinguished speakers' forums, enabling members to renew memberships, access exclusive information, and purchase or reserve event tickets.",
        website: "https://empireclubofcanada.com/",
        gallery: [
            "/images/projects/empireclub/empire (2).webp",
            "/images/projects/empireclub/empire (3).webp",
            "/images/projects/empireclub/empire (4).webp",
            "/images/projects/empireclub/empire (1).webp",
        ],
        outcomes: [
            "Membership renewals and event ticketing in one authenticated member area.",
            "Exclusive member information gated behind sign-in.",
        ],
    },
    {
        id: "deadinv",
        title: "DeadInv",
        category: "E-commerce",
        evidence: "Buyer–seller marketplace for building materials — listings, checkout, and promo pricing.",
        description:
            "Built an e-commerce marketplace for roofing and flooring materials, connecting buyers and sellers with listing, checkout, and promotional pricing — structured to grow into broader building-products categories.",
        website: "https://www.deadinv.com/",
        gallery: ["/images/projects/dis/dis (1).webp", "/images/projects/dis/dis (2).webp"],
        outcomes: [
            "Listing, checkout, and promotional pricing for a two-sided building-materials marketplace.",
            "Category structure ready to extend into broader building products.",
        ],
    },
    {
        id: "platin",
        title: "Platin Agency",
        category: "Agency website",
        evidence: "Agency site and client deliverables, led independently end-to-end.",
        description:
            "Platin's marketing website and related digital deliverables — responsive pages, campaign and service sections, and iterative releases with design and communications for an agency that handles branding and client projects at scale.",
        website: "https://platinagency.com/en",
        gallery: [],
        role: "Front-End Developer",
        period: "Part-time · Dec 2023 – Dec 2025",
        outcomes: [
            "Independently led front-end delivery for the agency's client web solutions.",
            "Designed and launched the agency's flagship website with SEO and performance priorities.",
            "Shipped campaign microsites (Nazari Cake) with a cohesive brand identity on mobile.",
        ],
    },
    {
        id: "bonyad-maskan",
        title: "Bonyad Maskan e-Services",
        category: "Public services",
        evidence: "Citizen-facing e-services portal for the national housing foundation.",
        description:
            "The housing foundation's public e-services portal — citizen-facing flows, service discovery, and resilient UI for housing-related programs and online requests at national scale.",
        website: "http://eservices.bonyadmaskan.ir/",
        gallery: [],
        outcomes: [
            "Large-audience citizen flows for housing programs and online requests.",
            "Resilient service-discovery UI built for national-scale traffic.",
        ],
    },
    {
        id: "rasad",
        title: "Rasad (Bonyad Maskan)",
        category: "BI dashboard",
        evidence: "Executive BI dashboard — chart-heavy screens that stay stable on heavy datasets.",
        description:
            "Built and maintained a BI dashboard for Bonyad Maskan's upper management — dense analytics views, KPIs, and many chart-heavy screens fed by live and aggregated data, with emphasis on clarity at a glance and stable performance under heavy datasets.",
        website: "https://rasad.bonyadmaskan.ir/",
        gallery: [],
        outcomes: [
            "Dense KPI and analytics screens fed by live and aggregated data.",
            "Stable performance under heavy datasets, with clarity at a glance.",
        ],
    },
    {
        id: "meymed",
        title: "Meymed",
        category: "Healthcare e-commerce",
        evidence: "Medical-supplies e-commerce for healthcare professionals and individuals.",
        description:
            "An online shop specializing in medical supplies and equipment for healthcare professionals and individuals.",
        website: "https://www.meymed.com/",
        gallery: [
            "/images/projects/meymed/meymed (1).webp",
            "/images/projects/meymed/meymed (2).webp",
            "/images/projects/meymed/meymed (3).webp",
        ],
        outcomes: [
            "Online shop for medical supplies and equipment.",
            "Shopping experience serving both professionals and individuals.",
        ],
    },
    {
        id: "mazpaper",
        title: "MazPaper",
        category: "BI dashboard",
        evidence: "Production, sales, supply, inventory, and downtime analytics on one screen.",
        description:
            "Built the management BI dashboard for Mazandaran Wood and Paper Industries (MazPaper) — production, sales, wood supply and inventory, and downtime analysis on one screen.",
        gallery: [],
        outcomes: [
            "Production, sales, wood supply, inventory, and downtime analysis consolidated on one screen.",
        ],
    },
    {
        id: "eskan-iran",
        title: "Eskan Iran",
        category: "BI dashboard",
        evidence: "Consolidated project and operations reporting for a construction group.",
        description:
            "Built a management BI dashboard for Eskan Iran, a housing and construction group — consolidated reporting on projects and operations.",
        gallery: [],
        outcomes: ["Consolidated reporting on projects and operations for management."],
    },
    {
        id: "bordar-plus",
        title: "Bordar Plus",
        category: "Construction website",
        evidence: "Multi-page Next.js marketing site — services, case studies, and client proof.",
        description:
            "Built the marketing site for Bordar Plus, a construction and infrastructure contractor — services, project case studies, client proof, and solutions, delivered as a multi-page Next.js build.",
        website: "https://bordar-web.vercel.app/",
        gallery: [],
        stack: ["Next.js"],
        outcomes: [
            "Services, project case studies, client proof, and solutions pages in one multi-page build.",
        ],
    },
    {
        id: "cyberno-club",
        title: "Cyberno Customer Club",
        category: "Customer portal",
        evidence: "Persian, right-to-left customer portal — OTP sign-in to support tickets.",
        description:
            "Customer portal for Cyberno's cybersecurity products — a Persian, right-to-left account area covering registration and OTP sign-in, product serials, orders, support tickets, surveys, notifications, and documentation.",
        website: "https://cc.cyberno.ir/",
        gallery: [],
        role: "Senior Front-End Developer",
        outcomes: [
            "Registration and OTP sign-in in a Persian, right-to-left account area.",
            "Product serials, orders, support tickets, surveys, and notifications in one portal.",
        ],
    },
];

/**
 * Display order for every surface that lists projects: `PROJECTS` is stored
 * oldest first so new work is appended, and the UI reads it newest first.
 */
export const PROJECTS_NEWEST_FIRST = [...PROJECTS].reverse();
