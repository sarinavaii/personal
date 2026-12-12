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
    | "mazpaper"
    | "donget"
    | "ghestet";

export type Project = {
    id: ProjectId;
    title: string;
    category: string;
    description: string;
    /** Omitted for private or NDA work that has no public destination. */
    website?: string;
    gallery: string[];
};

export const PROJECTS: Project[] = [
    {
        id: "empire-club",
        title: "Empire Club of Canada",
        category: "Membership platform",
        description:
            "Built a member platform for one of Canada's oldest and most distinguished speakers' forums, enabling members to renew memberships, access exclusive information, and purchase or reserve event tickets.",
        website: "https://empireclubofcanada.com/",
        gallery: [
            "/images/projects/empireclub/empire (2).webp",
            "/images/projects/empireclub/empire (3).webp",
            "/images/projects/empireclub/empire (4).webp",
            "/images/projects/empireclub/empire (1).webp",
        ],
    },
    {
        id: "deadinv",
        title: "DeadInv",
        category: "E-commerce",
        description:
            "Built an e-commerce marketplace for roofing and flooring materials, connecting buyers and sellers with listing, checkout, and promotional pricing — structured to grow into broader building-products categories.",
        website: "https://www.deadinv.com/",
        gallery: ["/images/projects/dis/dis (1).webp", "/images/projects/dis/dis (2).webp"],
    },
    {
        id: "platin",
        title: "Platin Agency",
        category: "Agency website",
        description:
            "Frontend work on Platin's marketing website and related digital deliverables — responsive pages, campaign and service sections, and iterative releases while working with design and communications on an agency that handles branding, campaigns, and client projects at scale.",
        website: "https://platinagency.com/en",
        gallery: [],
    },
    {
        id: "bonyad-maskan",
        title: "Bonyad Maskan e-Services",
        category: "Public services",
        description:
            "Frontend work on the housing foundation's public e-services portal — large-audience, citizen-facing flows, service discovery, and resilient UI for housing-related programs and online requests at national scale.",
        website: "http://eservices.bonyadmaskan.ir/",
        gallery: [],
    },
    {
        id: "rasad",
        title: "Rasad (Bonyad Maskan)",
        category: "BI dashboard",
        description:
            "Built and maintained a BI dashboard for Bonyad Maskan's upper management — dense analytics views, KPIs, and many chart-heavy screens fed by live and aggregated data, with emphasis on clarity at a glance and stable performance under heavy datasets.",
        website: "https://rasad.bonyadmaskan.ir/",
        gallery: [],
    },
    {
        id: "meymed",
        title: "Meymed",
        category: "Healthcare e-commerce",
        description:
            "An online shop specializing in medical supplies and equipment for healthcare professionals and individuals.",
        website: "https://www.meymed.com/",
        gallery: [
            "/images/projects/meymed/meymed (1).webp",
            "/images/projects/meymed/meymed (2).webp",
            "/images/projects/meymed/meymed (3).webp",
        ],
    },
    {
        id: "mazpaper",
        title: "MazPaper",
        category: "BI dashboard",
        description:
            "Built the management BI dashboard for Mazandaran Wood and Paper Industries (MazPaper) — production, sales, wood supply and inventory, and downtime analysis on one screen.",
        gallery: [],
    },
    {
        id: "eskan-iran",
        title: "Eskan Iran",
        category: "BI dashboard",
        description:
            "Built a management BI dashboard for Eskan Iran, a housing and construction group — consolidated reporting on projects and operations.",
        gallery: [],
    },
    {
        id: "bordar-plus",
        title: "Bordar Plus",
        category: "Construction website",
        description:
            "Built the marketing site for Bordar Plus, a construction and infrastructure contractor — services, project case studies, client proof, and solutions, delivered as a multi-page Next.js build.",
        website: "https://bordar-web.vercel.app/",
        gallery: [],
    },
    {
        id: "cyberno-club",
        title: "Cyberno Customer Club",
        category: "Customer portal",
        description:
            "Customer portal for Cyberno's cybersecurity products — a Persian, right-to-left account area covering registration and OTP sign-in, product serials, orders, support tickets, surveys, notifications, and documentation.",
        website: "https://cc.cyberno.ir/",
        gallery: [],
    },
    {
        id: "donget",
        title: "Donget",
        category: "Expense splitter",
        description:
            "Personal expense-splitting app for Iranian friend groups and roommates — record a shared cost in seconds, split it five ways, and read who owes whom without doing arithmetic: zero-sum balances, suggested settlements, Jalali dates, and a full Persian RTL interface.",
        website: "https://donget.salarsarinavaii.workers.dev/",
        gallery: ["/images/projects/donget/donget (1).webp", "/images/projects/donget/donget (2).webp"],
    },
    {
        id: "ghestet",
        title: "Ghestet",
        category: "Android app",
        description:
            "Offline-first Android app for tracking installments and cheques — what's due this month, overdue alerts, on-device reminders, a Jalali calendar and payoff forecasts, with backup/restore and optional cloud sync. The phone is the database.",
        website: "https://github.com/sarinavaii/payment-reminder/releases",
        gallery: [
            "/images/projects/ghestet/ghestet (1).webp",
            "/images/projects/ghestet/ghestet (2).webp",
            "/images/projects/ghestet/ghestet (3).webp",
        ],
    },
];

/**
 * Display order for every surface that lists projects: `PROJECTS` is stored
 * oldest first so new work is appended, and the UI reads it newest first.
 */
export const PROJECTS_NEWEST_FIRST = [...PROJECTS].reverse();
