// Project data for the Work page and the project detail pages.
//
// Only `number`, `title`, `category`, `discipline(s)`, `year`,
// `description`, `tags`, `tone`, `type` and `href` are required.
// Everything else is optional — the detail page only renders the
// blocks a project actually has:
//
//   summary    Longer intro under the title (falls back to description)
//   links      [{ label, href }] — the first one is styled as primary
//   facts      [{ label, value }] — "at a glance" row under the artwork
//   gallery    [{ type: "image" | "video" | "embed", src, alt, caption, poster? }]
//   caseStudy  [{ label, title, body?: string[], points?: (string | { title, text })[],
//                 stats?: [{ value, label }] }]
//   stack      [{ group, items: string[] }]
//   note       Small print at the end (status, credits)
//   featured   1, 2 or 3 to show the project on the homepage, in that order
//
// Every claim here must come from the project itself or be confirmed
// by Dhruv. Do not add results or metrics that can't be backed up.

export const projects = [
  {
    number: "01",
    featured: 2, // position in the homepage "Selected work" strip
    title: "ReValue",
    category: "SOFTWARE ENGINEERING",
    discipline: "web-development",
    disciplines: ["web-development", "product-design"],
    year: "2026",
    description:
      "A waste-to-rewards platform that connects households with recyclable waste to the agents who collect it.",
    summary:
      "ReValue turns household recycling into a simple loop: log your waste, book a pickup, and earn points when an agent collects it. Built as a three-sided product for users, collection agents and admins.",
    tags: ["React", "Firebase", "Product Design"],
    tone: "sage",
    type: "product",
    href: "/work/1",

    links: [
      { label: "Visit live site", href: "https://re-value.vercel.app" },
      { label: "View source", href: "https://github.com/dhrxvjhx/ReValue" },
    ],

    facts: [
      { label: "Context", value: "SEPM course project, SRMIST" },
      { label: "Platform", value: "Responsive web app" },
      { label: "Roles served", value: "Users, agents, admins" },
      { label: "Status", value: "Live on Vercel" },
    ],

    gallery: [
      {
        type: "image",
        src: "/projects/revalue/overview.webp",
        alt: "ReValue screens for pickups, history and earnings shown on several phones",
        caption: "Product overview — user and agent screens",
      },
    ],

    caseStudy: [
      {
        label: "Context",
        title: "Where it started.",
        body: [
          "ReValue was built as the Software Engineering and Project Management (SEPM) course project at SRMIST. It grew out of ReSourceful, an earlier recycling app concept built in Java and Firebase.",
          "The goal was to make responsible disposal of household waste easier than throwing recyclables away, by pairing people who have waste with people who collect it, and giving them a reason to keep coming back.",
        ],
      },
      {
        label: "The product",
        title: "Three roles, one loop.",
        body: [
          "Each role gets its own set of screens behind role-gated routes, so users, agents and admins only ever see what they're allowed to act on.",
        ],
        points: [
          {
            title: "Users",
            text: "Submit waste with photos, pick a pickup slot, follow each pickup on a live timeline, and redeem points for rewards.",
          },
          {
            title: "Agents",
            text: "See assigned pickups on a dashboard, along with their pickup history and an earnings breakdown.",
          },
          {
            title: "Admins",
            text: "Monitor the platform through charts, manage pickups, and administer users and roles.",
          },
        ],
      },
      {
        label: "Engagement",
        title: "Making it worth coming back.",
        body: [
          "Points, levels and badges are driven by a single gamification config, so the reward rules live in one place instead of being scattered across screens.",
        ],
        points: [
          "Ten levels, from Starter to Savior of Earth",
          "Badges for pickup milestones and point thresholds",
          "A leaderboard, reward history and in-app notifications with sound",
        ],
      },
      {
        label: "Architecture",
        title: "How it's built.",
        body: [
          "The frontend is a React 19 single-page app with nested, role-protected routes. Firebase handles authentication, data, images and server-side logic, with separate service modules for pickups, rewards, notifications and storage.",
        ],
        points: [
          {
            title: "Pickup lifecycle",
            text: "Each pickup moves from pending to assigned to completed, and that status drives both the user's timeline and the agent's dashboard.",
          },
          {
            title: "Access control",
            text: "Protected routes check authentication; role-based routes and a role redirect send each account to the right part of the app.",
          },
          {
            title: "Interface",
            text: "A glassmorphism design system with dark mode, skeleton loaders and empty states.",
          },
        ],
      },
      {
        label: "Challenges",
        title: "What took the most work.",
        body: [
          "Across sprints, the hardest parts were hardening role-based access so each role was properly isolated, and migrating data onto Firestore without breaking the flows built on top of it.",
        ],
      },
    ],

    stack: [
      { group: "Frontend", items: ["React 19", "Vite", "React Router 7", "Tailwind CSS", "Framer Motion", "Recharts"] },
      { group: "Backend", items: ["Firebase Auth", "Firestore", "Firebase Storage", "Cloud Functions"] },
      { group: "Delivery", items: ["Vercel"] },
    ],
  },

  {
    number: "02",
    title: "CloudGuard AI",
    category: "CLOUD ENGINEERING",
    discipline: "web-development",
    disciplines: ["web-development"],
    year: "2026",
    description:
      "A multi-tenant cloud security posture API that checks cloud resources against security policies and scores compliance.",
    summary:
      "CloudGuard AI is a multi-tenant cloud security posture management (CSPM) platform. Organisations define security policies, run scans over their cloud resources, and get findings and a compliance score back.",
    tags: ["TypeScript", "Node.js", "MongoDB"],
    tone: "blue",
    type: "systems",
    href: "/work/2",

    links: [
      { label: "View source", href: "https://github.com/dhrxvjhx/cloudguard-ai" },
    ],

    facts: [
      { label: "Context", value: "Cloud Product & Platform Engineering, SRMIST" },
      { label: "Scope", value: "Backend API" },
      { label: "Stack", value: "Express + TypeScript on MongoDB" },
    ],

    caseStudy: [
      {
        label: "Context",
        title: "Security as a product.",
        body: [
          "CloudGuard AI was built for the Cloud Product and Platform Engineering course at SRMIST as a project-based learning deliverable, reviewed by faculty across several milestones.",
          "The brief was to design a cloud product the way a real SaaS team would: many organisations on one platform, each with its own users, policies and data.",
        ],
      },
      {
        label: "The problem",
        title: "Misconfigurations hide in plain sight.",
        body: [
          "Many cloud incidents start with a setting rather than an exploit: a storage bucket left public, an over-privileged user, a security group open to the internet. CloudGuard's policy rules target exactly these:",
        ],
        points: [
          "Public S3 buckets",
          "Admin-level IAM users and users without MFA",
          "Open security groups",
          "Publicly reachable RDS databases",
        ],
      },
      {
        label: "How it works",
        title: "Policies, scans, findings.",
        points: [
          {
            title: "Tenants and access",
            text: "Each organisation is a tenant with its own users. JWT authentication protects every route, and only admins can create or delete policies and start scans.",
          },
          {
            title: "Scanning",
            text: "A scan matches each cloud resource to the policy rules that apply to its type and records every violation as a finding with a severity. For now, scans run against a simulated AWS resource inventory rather than a live account.",
          },
          {
            title: "Compliance score",
            text: "Each tenant starts at 100. Findings deduct points weighted by severity (low 1, medium 3, high 7, critical 15), and results are broken down by severity, resource type and policy.",
          },
        ],
      },
      {
        label: "Architecture",
        title: "A layered API.",
        body: [
          "The API is organised into routes, controllers, services and Mongoose models, so request handling, business rules and data access stay separate.",
        ],
        points: [
          { title: "Auth", text: "Register, log in and fetch the current user, with bcrypt-hashed passwords and JWTs." },
          { title: "Tenants and policies", text: "Create tenants, and create, list and delete policies per tenant." },
          { title: "Scans and findings", text: "Run a scan, fetch scan results, and list or inspect individual findings." },
          { title: "Compliance", text: "Summary score, current violations and scan history for each tenant." },
        ],
      },
    ],

    stack: [
      { group: "Backend", items: ["Node.js", "Express", "TypeScript"] },
      { group: "Data", items: ["MongoDB", "Mongoose"] },
      { group: "Security", items: ["JWT", "bcrypt", "Role-based access"] },
    ],

    note: "This page covers the backend API in the public repository.",
  },

  {
    number: "03",
    featured: 3, // position in the homepage "Selected work" strip
    title: "Wildfire Intelligence",
    category: "GEO-SPATIAL RESEARCH",
    discipline: "ai-research",
    disciplines: ["ai-research"],
    year: "2026",
    description:
      "A wildfire spread simulation for the Himalayan wildland–urban interface that accounts for roads and buildings, not just terrain.",
    summary:
      "Infrastructure-aware wildfire propagation simulation using geospatial cellular automata, applied to the wildland–urban interface around Nainital, Uttarakhand.",
    tags: ["Python", "GIS", "Cellular Automata"],
    tone: "earth",
    type: "research",
    href: "/work/3",

    facts: [
      { label: "Context", value: "Third-year minor project, SRMIST" },
      { label: "Study area", value: "Nainital, Uttarakhand" },
      { label: "Model", value: "Cellular automata, 30 m grid" },
      { label: "Paper", value: "Submitted, July 2026" },
    ],

    caseStudy: [
      {
        label: "The question",
        title: "Fire doesn't spread on a blank map.",
        body: [
          "Standard cellular automata wildfire models treat the landscape as uniform: fire moves from cell to cell based on terrain and a base probability. But at the edge of towns, roads can act as firebreaks and dense buildings change what is at stake.",
          "This project asks how much that infrastructure changes the picture in a real Himalayan wildland–urban interface.",
        ],
      },
      {
        label: "Approach",
        title: "Two new modifiers.",
        body: [
          "The core contribution is two infrastructure-aware indices added to the spread model:",
        ],
        points: [
          {
            title: "Road Firebreak Index (RFI)",
            text: "Reduces the chance of fire crossing cells with road coverage.",
          },
          {
            title: "Building Density Index (BDI)",
            text: "Increases spread likelihood where buildings cluster, reflecting the added fuel and exposure.",
          },
          {
            title: "Spread rule",
            text: "P(spread) = P(base) × f(slope) × (1 − RFI) × (1 + BDI)",
          },
        ],
      },
      {
        label: "Data and pipeline",
        title: "From elevation data to a simulation.",
        body: [
          "The model runs on a 563 × 655 grid at 30 m resolution (368,765 cells) in UTM Zone 44N, built from an SRTM elevation model and OpenStreetMap road and building data.",
        ],
        points: [
          "Load: SRTM GL1 DEM from OpenTopography, roads and buildings from OpenStreetMap",
          "Preprocess: reproject and align everything to a common grid",
          "Feature engineering: slope, road coverage and building density per cell",
          "Simulate: run the cellular automaton step by step",
          "Visualise: spread maps and comparison outputs",
        ],
      },
      {
        label: "Results",
        title: "Infrastructure changes the outcome.",
        body: [
          "Each scenario was run twice, with and without the infrastructure modifiers, so the effect of roads and buildings could be measured directly.",
        ],
        stats: [
          { value: "24.1%", label: "less area burned" },
          { value: "24.3%", label: "slower spread" },
          { value: "12 → 4", label: "vulnerable buildings" },
        ],
      },
      {
        label: "Outcome",
        title: "Taking it further.",
        body: [
          "A paper based on this work was submitted in July 2026 to the IIPMB AgriTech & Plantation 5.0 Conference in Bengaluru, under the Climate Change and Resilience track.",
        ],
      },
    ],

    stack: [
      { group: "Language", items: ["Python"] },
      { group: "Geospatial", items: ["Rasterio", "GeoPandas", "NumPy"] },
      { group: "Data", items: ["SRTM GL1 DEM", "OpenStreetMap"] },
      { group: "Method", items: ["Cellular automata", "Comparative simulation"] },
    ],
  },

  {
    number: "04",
    title: "Fear Therapy",
    category: "IMMERSIVE EXPERIENCE",
    discipline: "immersive-experiments",
    disciplines: ["immersive-experiments"],
    year: "2025",
    description:
      "VR exposure therapy that reacts to your heart rate, built in Unity with a live pulse sensor.",
    summary:
      "Fear Therapy places people inside controlled phobia scenarios in virtual reality while a pulse sensor watches their heart rate. When fear spikes, the experience responds: first with a calming prompt, then by taking them somewhere peaceful.",
    tags: ["Unity", "VR", "Biofeedback"],
    tone: "violet",
    type: "experiments",
    href: "/work/4",

    links: [
      { label: "View source", href: "https://github.com/dhrxvjhx/Fear-Therapy" },
      { label: "Heartbeat server", href: "https://github.com/dhrxvjhx/heartbeat-sensor" },
    ],

    facts: [
      { label: "Context", value: "Introduction to Metaverse course, SRMIST" },
      { label: "Built", value: "Feb – Apr 2025, team of three" },
      { label: "Platform", value: "Meta Quest 2 (OpenXR)" },
      { label: "Exhibited", value: "Twin Tech Expo, 130+ visitors" },
    ],

    gallery: [
      {
        type: "embed",
        src: "https://youtu.be/LbMM9dzmEbo",
        caption: "Fear Therapy demonstration",
      },
    ],

    caseStudy: [
      {
        label: "The idea",
        title: "Exposure, with a safety net.",
        body: [
          "Exposure therapy works by facing a fear in small, controlled steps. VR makes those steps easy to stage, but a headset can't see how the person inside it is actually coping.",
          "Fear Therapy closes that gap by reading the user's heart rate live and letting the experience respond to it.",
          "It was built by a team of three between February and April 2025 for the Introduction to Metaverse course at SRMIST, as a digital-twin style link between a physical sensor and a virtual environment.",
        ],
      },
      {
        label: "Scenarios",
        title: "Three fears, one calm place.",
        points: [
          {
            title: "Heights",
            text: "A procedurally generated city where the user teleports to progressively higher levels.",
          },
          {
            title: "Darkness",
            text: "A dark environment with flickering lights.",
          },
          {
            title: "Enclosed spaces",
            text: "A tight maze where doors close behind you as you move through it.",
          },
          {
            title: "Japanese garden",
            text: "The calm space users are taken to when their heart rate gets too high.",
          },
        ],
      },
      {
        label: "How it works",
        title: "From pulse to scene.",
        body: [
          "A MAX30102 pulse sensor on an ESP32 posts BPM readings to a small Express relay server. Unity polls that server every few seconds and compares the reading against two thresholds.",
        ],
        points: [
          {
            title: "Spike threshold",
            text: "Shows a calming prompt for the current level, with a cooldown so it doesn't repeat constantly.",
          },
          {
            title: "Danger threshold",
            text: "Leaves the scenario immediately and loads the peaceful scene.",
          },
        ],
      },
      {
        label: "Exhibition",
        title: "In other people's hands.",
        body: [
          "The platform was user-tested and then exhibited at Twin Tech Expo, where more than 130 people tried it.",
        ],
        stats: [{ value: "130+", label: "people tried it at Twin Tech Expo" }],
      },
    ],

    stack: [
      { group: "Experience", items: ["Unity 6", "C#", "URP", "OpenXR", "XR Interaction Toolkit"] },
      { group: "Hardware", items: ["ESP32", "MAX30102 pulse sensor", "Meta Quest 2"] },
      { group: "Server", items: ["Node.js", "Express"] },
    ],

    note:
      "The original development machine was lost, so the public repository holds the recovered parts of the project. Environment art comes from free Unity Asset Store packs.",
  },

  {
    number: "05",
    featured: 1, // position in the homepage "Selected work" strip
    title: "ClaimShield",
    category: "PRODUCT ENGINEERING",
    discipline: "web-development",
    disciplines: ["web-development", "product-design"],
    year: "2026",
    description:
      "Parametric income insurance for delivery workers that pays out automatically when rain, heat or outages stop them from working.",
    summary:
      "ClaimShield is a parametric micro-insurance platform for gig delivery workers. Instead of filing claims, workers are paid automatically when real-world triggers such as heavy rain, extreme heat or platform outages cross a threshold.",
    tags: ["React", "Node.js", "Firebase"],
    tone: "teal",
    type: "trigger",
    href: "/work/5",

    links: [
      { label: "Try the demo", href: "https://guidewire-devtrails-zeta.vercel.app/" },
      { label: "View source", href: "https://github.com/dhrxvjhx/guidewire-devtrails" },
    ],

    facts: [
      { label: "Context", value: "Guidewire DEVTrails 2026" },
      { label: "Result", value: "Preliminary final round" },
      { label: "Role", value: "Team lead" },
    ],

    gallery: [
      {
        type: "video",
        src: "/projects/claimshield/pitch.mp4",
        poster: "/projects/claimshield/pitch-cover.webp",
        caption: "DEVTrails pitch walkthrough",
      },
      {
        type: "image",
        src: "/projects/claimshield/cls-engine.webp",
        alt: "Pitch slide showing a Contextual Legitimacy Score of 94 out of 100 and its signals",
        caption: "The Contextual Legitimacy Score",
      },
      {
        type: "image",
        src: "/projects/claimshield/response-tiers.webp",
        alt: "Pitch slide with green, amber and red response tiers",
        caption: "Three-tier response system",
      },
      {
        type: "image",
        src: "/projects/claimshield/claim-flow.webp",
        alt: "Pitch slide showing the six stages a claim flows through",
        caption: "How a payout flows through the system",
      },
    ],

    caseStudy: [
      {
        label: "Context",
        title: "Insurance without a claim form.",
        body: [
          "ClaimShield was built for Guidewire DEVTrails 2026. I led the team, which reached the preliminary final round.",
          "Delivery workers lose income whenever weather or outages stop them from riding, and traditional insurance asks them to prove that loss after the fact. ClaimShield removes the claim entirely: if a measurable trigger fires in their area, they are paid.",
        ],
      },
      {
        label: "The product",
        title: "Weekly cover, automatic payouts.",
        body: [
          "Workers pick a weekly plan that matches how they are paid. Premiums are priced per pincode using local flood risk, so the same city can carry different prices in different neighbourhoods.",
        ],
        points: [
          { title: "Heavy rainfall", text: "Live weather data, checked against a rainfall threshold." },
          { title: "Extreme heat", text: "Pays out above a temperature threshold." },
          { title: "Flood alerts", text: "Rainfall combined with an official flood alert level." },
          { title: "Platform downtime", text: "Partial cover when the delivery platform goes down." },
          { title: "Severe pollution", text: "An AQI trigger on the highest plan." },
        ],
      },
      {
        label: "Fraud detection",
        title: "Trust, scored quietly.",
        body: [
          "Automatic payouts invite abuse, such as faked GPS locations. Every payout runs through a Contextual Legitimacy Score that combines six signals, including account age, policy tenure, claim frequency, location consistency and clustering across many workers at once.",
        ],
        points: [
          { title: "Green (60+)", text: "Paid instantly." },
          { title: "Amber (35–59)", text: "Held for an admin to review." },
          { title: "Red (below 35)", text: "Blocked, with an appeal path for the worker." },
        ],
      },
      {
        label: "Architecture",
        title: "How it's built.",
        body: [
          "A React frontend and an Express backend share Firebase for authentication and data. A scheduler checks every trigger every five minutes and collects weekly premiums; when a trigger fires, the backend finds affected workers, including those whose GPS places them in the zone, scores each payout and credits their wallet.",
        ],
        points: [
          { title: "Worker app", text: "Onboarding, policy management with a live quote, a wallet with transaction history, and real-time payout alerts." },
          { title: "Admin dashboard", text: "Payout queue, loss ratio, a 48-hour forecast of payout exposure, and a simulator to fire any trigger." },
          { title: "Pricing model", text: "An eight-feature weighted risk model that adjusts the base premium, built so a trained model can replace it later." },
        ],
      },
    ],

    stack: [
      { group: "Frontend", items: ["React", "Vite", "Tailwind CSS"] },
      { group: "Backend", items: ["Node.js", "Express", "node-cron"] },
      { group: "Data & services", items: ["Firebase Auth", "Firestore", "OpenWeatherMap"] },
      { group: "Hosting", items: ["Vercel", "Render"] },
    ],

    note: "Payments in the demo use a mock payment gateway.",
  },

  {
    number: "06",
    title: "Snap Lenses",
    category: "AUGMENTED REALITY",
    discipline: "immersive-experiments",
    disciplines: ["immersive-experiments"],
    year: "2020",
    description:
      "A set of published AR lenses for Snapchat, from face-tracked character games to colour-graded camera filters.",
    summary:
      "Augmented reality lenses built in Lens Studio and published on Snapchat: face-tracked games that pick a character above your head, campaign lenses, photo frames and a range of colour-graded camera filters.",
    tags: ["Lens Studio", "AR", "Face Tracking"],
    tone: "rose",
    type: "lens",
    href: "/work/6",

    links: [
      { label: "Try the lenses", href: "https://www.snapchat.com/@dhrxvjhx" },
    ],

    facts: [
      { label: "Platform", value: "Snapchat" },
      { label: "Tool", value: "Lens Studio" },
      { label: "Published", value: "14 public lenses" },
      { label: "Active", value: "Dec 2020 – Oct 2024" },
    ],

    // Snapcodes for all 14 lenses. Open a sheet full size and scan a code
    // with Snapchat to try that lens.
    gallery: [
      {
        type: "image",
        src: "/projects/snap-lenses/games-and-campaigns.webp",
        alt: "Snapcodes for four lenses: Which Riverdale, Gossip Girl Which, #ChooseToChallenge and Frame Your Pic",
        caption: "Games and campaigns — scan a code with Snapchat to try it",
      },
      {
        type: "image",
        src: "/projects/snap-lenses/camera-filters-1.webp",
        alt: "Snapcodes for five camera filters: 2000s Aesthetic, Urban, Berlin, Lightleak I and Sassy",
        caption: "Camera filters, part one",
      },
      {
        type: "image",
        src: "/projects/snap-lenses/camera-filters-2.webp",
        alt: "Snapcodes for five camera filters: Moody Black, Orange N Teal, Chroma, Cherry and CC BW",
        caption: "Camera filters, part two",
      },
    ],

    caseStudy: [
      {
        label: "Context",
        title: "Where the immersive work started.",
        body: [
          "Long before the VR work, augmented reality started on a phone camera. From December 2020 to October 2024 I designed and published lenses for Snapchat in Lens Studio, along with filters for Instagram.",
          "Lenses are a tight design brief: they have to read instantly on a small screen, react to a face or scene in real time, and be fun enough that people share what they captured.",
        ],
      },
      {
        label: "The lenses",
        title: "Four kinds of lens.",
        points: [
          {
            title: "Face-tracked games",
            text: "\"Which character are you?\" randomisers, such as Which Riverdale and Gossip Girl Which, that track the face and land on a result above the user's head.",
          },
          {
            title: "Campaign lenses",
            text: "#ChooseToChallenge, built around the International Women's Day theme of the same name.",
          },
          {
            title: "Photo lenses",
            text: "Frame Your Pic, which turns a capture into a framed photo layout.",
          },
          {
            title: "Camera filters",
            text: "Colour-graded looks for everyday captures: 2000s Aesthetic, Urban, Berlin, Lightleak I, Sassy, Moody Black, Orange N Teal, Chroma, Cherry and CC BW.",
          },
        ],
      },
      {
        label: "Craft",
        title: "Small canvas, real time.",
        body: [
          "Every lens runs live on the camera feed, so each one balances how it looks against how smoothly it runs on a phone. The filters are mostly about colour: building a consistent grade that flatters faces and scenes in very different lighting.",
          "The same instincts carried into Fear Therapy: designing for what a person sees in the moment, and responding to them in real time.",
        ],
      },
    ],

    stack: [
      { group: "Tools", items: ["Lens Studio"] },
      { group: "Techniques", items: ["Face tracking", "Colour grading", "Real-time effects"] },
      { group: "Platforms", items: ["Snapchat", "Instagram"] },
    ],
  },
];
