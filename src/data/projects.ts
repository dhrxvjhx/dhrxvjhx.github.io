// Project data for the Work page and the project detail pages.
//
// Only `number`, `title`, `category`, `discipline(s)`, `year`,
// `description`, `tags`, `tone`, `type` and `href` are required.
// Everything else is optional — the detail page only renders the
// blocks a project actually has:
//
//   summary    Longer intro under the title (falls back to description)
//   cover      { src, alt } real screenshot for the card; without it the
//              card shows the CSS artwork (always the first gallery slide)
//   links      [{ label, href }] — the first one is styled as primary
//   facts      [{ label, value }] — "at a glance" row under the artwork
//   gallery    [{ type: "image" | "video" | "embed", src, alt, caption, poster? }]
//   caseStudy  [{ title, body?: string[], points?: (string | { title, text })[],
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
    category: "Software engineering",
    discipline: "web-development",
    disciplines: ["web-development", "product-design"],
    year: "2026",
    description:
      "A campus recycling app: students book a pickup, an agent weighs the waste at the door, and the student earns points for every verified kilogram.",
    summary:
      "ReValue connects students who have recyclable waste with campus pickup agents. A student books a pickup, an agent collects and weighs it, and the student earns RePoints they can redeem for rewards. Admins assign the pickups and keep an eye on the whole thing.",
    tags: ["React", "Firebase", "PWA"],
    tone: "sage",
    type: "product",
    href: "/work/1",

    links: [
      { label: "Visit live site", href: "https://re-value.vercel.app" },
      { label: "View source", href: "https://github.com/dhrxvjhx/ReValue" },
    ],

    facts: [
      { label: "Context", value: "SEPM course project, SRMIST" },
      { label: "Platform", value: "Installable web app" },
      { label: "Accounts", value: "Students, agents, admins" },
      { label: "Status", value: "Live on Vercel" },
    ],

    gallery: [
      {
        type: "embed",
        src: "https://youtu.be/fAMK-AXu2qc",
        caption: "Launch video",
      },
      {
        type: "image",
        src: "/projects/revalue/landing.webp",
        alt: "ReValue landing page: book a recycling pickup on campus and turn every kilogram into rewards, with a three-step how it works section",
        caption: "Landing page",
      },
      {
        type: "image",
        src: "/projects/revalue/dashboard.webp",
        alt: "Student dashboard showing a 620 RePoints balance, level progress, the next pickup's timeline and recent activity",
        caption: "Student dashboard",
      },
      {
        type: "image",
        src: "/projects/revalue/booking.webp",
        alt: "Last step of booking a pickup: waste types and weights, time slot, address and an estimate of the points",
        caption: "Booking, review step",
      },
      {
        type: "image",
        src: "/projects/revalue/agent.webp",
        alt: "Agent screen for an assigned pickup with fields for the weighed amount of each material and a proof photo",
        caption: "Agent weighing a pickup",
      },
      {
        type: "image",
        src: "/projects/revalue/admin.webp",
        alt: "Admin overview with pickup counts by status, waste by material and the top agents and students",
        caption: "Admin overview",
      },
      {
        type: "image",
        src: "/projects/revalue/phones.webp",
        alt: "Student, agent and admin screens on phones",
        caption: "On phones, in light and dark",
      },
    ],

    caseStudy: [
      {
        title: "Background",
        body: [
          "ReValue started as my Software Engineering and Project Management (SEPM) course project at SRMIST, and grew out of ReSourceful, an earlier recycling app idea of mine built in Java and Firebase.",
          "The rule the whole app is built around: points come from weight an agent has checked at the door, not from what a student says they have.",
        ],
      },
      {
        title: "One pickup, three people",
        body: [
          "Every pickup is a single record that moves from requested to assigned to completed. Students, agents and admins all work on that same record, each from their own screens.",
        ],
        points: [
          {
            title: "Students",
            text: "Book a pickup in three steps (waste, time slot, review), follow it on a timeline, and redeem RePoints for rewards that arrive by email.",
          },
          {
            title: "Agents",
            text: "See assigned pickups with the address, enter the weighed amount of each material, attach a proof photo and close the job. They earn ₹0.5 per point they verify.",
          },
          {
            title: "Admins",
            text: "Assign waiting pickups to agents, see every pickup and its status, and work through a list of rewards waiting to be sent.",
          },
        ],
      },
      {
        title: "Keeping the points honest",
        body: [
          "A student earns 10 RePoints per verified kilogram. Because points are what people care about, they're also what needs the most protection.",
        ],
        points: [
          "Firestore security rules check the points awarded against the recorded weights, and guard rewards and pickup status",
          "An agent's weight that is more than three times above or below the student's estimate gets flagged as a likely typo",
          "The booking flow checks for common mistakes before a pickup is confirmed",
        ],
      },
      {
        title: "The redesign",
        body: [
          "In December 2026 I redesigned every screen around a new design system, with light and dark themes that follow the device. Levels, badges, a leaderboard and referral bonuses stayed, and the app only shows real data from Firestore: no made-up user counts or impact figures.",
          "It's an installable PWA, pages load on demand to keep the first load small, and the points and formatting logic has unit tests.",
        ],
      },
      {
        title: "What I'd change",
        body: ["Looking back, four things I'd do differently:"],
        points: [
          "Work out points on the server. Firestore rules check the points, but the browser still writes them; a Cloud Function should do the sum so the client never touches points at all.",
          "Ask for stronger proof of weight. The agent's typed weight is still taken on trust, so I'd check it against a photo of the scale reading or add random admin spot checks.",
          "Send push notifications when a pickup is assigned or completed, so students don't have to keep opening the timeline.",
          "Pilot it before polishing it: run it with one hostel block first and measure pickups and kilograms collected.",
        ],
      },
    ],

    stack: [
      { group: "Frontend", items: ["React 19", "Vite 7", "React Router 7", "Tailwind CSS", "PWA"] },
      { group: "Backend", items: ["Firebase Auth", "Firestore", "Cloudinary"] },
      { group: "Delivery", items: ["Vercel"] },
    ],
  },

  {
    number: "02",
    title: "CloudGuard AI",
    category: "Cloud security",
    discipline: "web-development",
    disciplines: ["web-development", "ai-research"],
    year: "2026",
    description:
      "Scans cloud resources against each organisation's security policies, records every violation, and scores each one from 0 to 10 with an anomaly-detection model so the most dangerous misconfigurations come up first.",
    summary:
      "A multi-tenant cloud security posture management (CSPM) platform that finds cloud misconfigurations and ranks them with an Isolation Forest risk engine.",
    tags: ["TypeScript", "FastAPI", "scikit-learn"],
    tone: "blue",
    type: "systems",
    href: "/work/2",

    links: [
      { label: "Try the demo", href: "https://cloudguard-frontend-in6d.onrender.com" },
      { label: "View source", href: "https://github.com/dhrxvjhx/cloudguard-ai" },
    ],

    facts: [
      { label: "Context", value: "Cloud Product & Platform Engineering, SRMIST" },
      { label: "Services", value: "Dashboard, API, risk engine" },
      { label: "Risk model", value: "Isolation Forest" },
      { label: "Status", value: "Live on Render, Dec 2026" },
    ],

    gallery: [
      {
        type: "embed",
        src: "https://youtu.be/R3eQ-d1XHyI",
        caption: "CloudGuard AI walkthrough",
      },
      {
        type: "image",
        src: "/projects/cloudguard/dashboard.webp",
        alt: "Dashboard after a scan: compliance score, findings by severity and by resource type",
        caption: "Dashboard",
      },
      {
        type: "image",
        src: "/projects/cloudguard/violations.webp",
        alt: "Violations list sorted by AI risk score, with severity and policy for each resource",
        caption: "Violations, sorted by AI risk",
      },
      {
        type: "image",
        src: "/projects/cloudguard/risk-heatmap.webp",
        alt: "Risk heatmap of resource type against severity, with average AI risk per cell",
        caption: "Risk heatmap",
      },
      {
        type: "image",
        src: "/projects/cloudguard/compliance.webp",
        alt: "Compliance overview with severity breakdown and violations by policy",
        caption: "Compliance overview",
      },
      {
        type: "image",
        src: "/projects/cloudguard/policies.webp",
        alt: "Policy management table listing the five rule types and their severities",
        caption: "Policies",
      },
      {
        type: "image",
        src: "/projects/cloudguard/login.webp",
        alt: "CloudGuard AI sign-in page",
        caption: "Sign-in",
      },
    ],

    caseStudy: [
      {
        title: "Background",
        body: [
          "Rule-based cloud scanners report a public S3 bucket and a minor misconfiguration with the same urgency. CloudGuard AI adds a second layer that scores every violation, so the most dangerous ones come up first.",
          "I built it for the Cloud Product and Platform Engineering course at SRMIST, and finished and deployed it in December 2026. Each organisation on the platform is a fully isolated tenant with its own users, policies and data.",
        ],
      },
      {
        title: "Three services",
        points: [
          {
            title: "Dashboard",
            text: "React and Vite, with a compliance overview, a violations list you can sort by AI risk and rescore on demand, a risk heatmap of resource type against severity, and policy management.",
          },
          {
            title: "API",
            text: "Express and TypeScript on MongoDB Atlas. Every record and query is scoped by tenant, JWT auth has admin and member roles, and middleware logs logins, policy changes, scans and risk analysis.",
          },
          {
            title: "Risk engine",
            text: "A Python FastAPI service running scikit-learn's Isolation Forest, with a bulk endpoint that scores a whole scan's violations at once.",
          },
        ],
      },
      {
        title: "What it looks for",
        body: [
          "The policy engine covers five rule types, and each tenant gets a compliance score from 0 to 100, weighted by severity:",
        ],
        points: [
          "Public S3 buckets",
          "IAM users with admin rights",
          "Users without MFA",
          "Security groups open to the internet",
          "Publicly reachable RDS databases",
        ],
      },
      {
        title: "Scoring the risk",
        body: [
          "Every violation becomes a feature vector: resource type, severity, violation count, public exposure, encryption, MFA and resource age. The Isolation Forest is trained on synthetic healthy configurations, so anything unusual stands out.",
          "The final score blends 40% anomaly score with 60% rule-based weights, and it is worked out automatically after every scan.",
        ],
        stats: [
          { value: "7", label: "features per violation" },
          { value: "200", label: "trees in the forest" },
          { value: "0–10", label: "risk score" },
        ],
      },
      {
        title: "Built to keep running",
        body: [
          "If the risk engine is down, scans still finish and the violations are rescored in the background once it is back.",
          "Each service has its own Dockerfile, the whole stack runs with docker-compose, and a Render Blueprint deploys all three.",
        ],
      },
    ],

    stack: [
      { group: "Frontend", items: ["React 19", "Vite", "Tailwind CSS", "Recharts"] },
      { group: "Backend", items: ["Node.js", "Express", "TypeScript", "JWT"] },
      { group: "Data", items: ["MongoDB Atlas", "Mongoose"] },
      { group: "Risk engine", items: ["Python", "FastAPI", "scikit-learn", "NumPy"] },
      { group: "Delivery", items: ["Docker", "Render"] },
    ],

    note: "Scans run against built-in mock AWS resources, not a live cloud account, and the model is trained on synthetic data.",
  },

  {
    number: "03",
    featured: 3, // position in the homepage "Selected work" strip
    title: "Wildfire Intelligence",
    category: "Geospatial research",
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
        title: "Why roads and buildings matter",
        body: [
          "Standard cellular automata wildfire models treat the landscape as uniform: fire moves from cell to cell based on terrain and a base probability. But at the edge of towns, roads can act as firebreaks and dense buildings change what is at stake.",
          "The project measures how much that infrastructure changes the picture in a real Himalayan wildland–urban interface.",
        ],
      },
      {
        title: "Two new terms in the spread rule",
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
        title: "Data and pipeline",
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
        title: "Results",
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
        title: "The paper",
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
    category: "Immersive experience",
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
        title: "Why we built it",
        body: [
          "Exposure therapy works by facing a fear in small, controlled steps. VR makes those steps easy to stage, but a headset can't see how the person inside it is actually coping.",
          "Fear Therapy reads the user's heart rate live and lets the experience respond to it.",
          "Three of us built it between February and April 2025 for the Introduction to Metaverse course at SRMIST, as a digital-twin style link between a physical sensor and a virtual environment.",
        ],
      },
      {
        title: "The scenarios",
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
        title: "How the sensor talks to Unity",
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
        title: "At Twin Tech Expo",
        body: [
          "We user-tested it and then exhibited it at Twin Tech Expo, where more than 130 people tried it.",
        ],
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
    category: "Product engineering",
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
        title: "The idea",
        body: [
          "I led our team through Guidewire DEVTrails 2026, and we reached the preliminary final round.",
          "Delivery workers lose income whenever weather or outages stop them from riding, and normal insurance asks them to prove that loss afterwards. We dropped the claim entirely: if a measurable trigger fires in their area, they get paid.",
        ],
      },
      {
        title: "What workers get",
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
        title: "Stopping fake claims",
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
        title: "How it's built",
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
    category: "Augmented reality",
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
        caption: "Games and campaigns. Scan a code with Snapchat to try it",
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
        title: "Background",
        body: [
          "From December 2020 to October 2024 I made and published lenses for Snapchat in Lens Studio, along with some filters for Instagram. It's how I first got into AR, years before the VR work.",
        ],
      },
      {
        title: "The lenses",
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
    ],

    stack: [
      { group: "Tools", items: ["Lens Studio"] },
      { group: "Techniques", items: ["Face tracking", "Colour grading", "Real-time effects"] },
      { group: "Platforms", items: ["Snapchat", "Instagram"] },
    ],
  },
];
