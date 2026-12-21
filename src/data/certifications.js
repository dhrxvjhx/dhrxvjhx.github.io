// Certifications, badges, courses and events, checked against the
// certificates and badge pages themselves. Images live in public/certs/.
const img = (name) => `/certs/${name}.webp`;
const credly = (id) => `https://www.credly.com/badges/${id}`;

export const CREDLY_PROFILE = "https://www.credly.com/users/dj6309";
export const CREDLY_CISCO_PROFILE = "https://www.credly.com/users/dhruv-jha11";
export const HOLOPIN_PROFILE = "https://www.holopin.io/@dhrxvjhx";

export const oracle = {
  name: "Oracle Cloud Infrastructure Certified Foundations Associate",
  badge: img("oracle-oci-foundations"),
  earned: "21 Dec 2026",
  validUntil: "Dec 2028",
  verify:
    "https://catalog-education.oracle.com/pls/certview/sharebadge?id=02AD570325246DE5A22C3B86BD5C07779F85CD3EC91237ABB0D19A42DABCAD2A",
};

export const googleCloud = [
  { name: "Build Infrastructure with Terraform on Google Cloud", badge: img("gc-terraform"), href: credly("b5267c59-3042-44ad-bf58-5803c59296fb") },
  { name: "Develop Your Google Cloud Network", badge: img("gc-network"), href: credly("f7c7e7a4-c9f3-432f-841e-d7d1f9afa64c") },
  { name: "Set Up an App Dev Environment on Google Cloud", badge: img("gc-appdev"), href: credly("2dece90d-20bb-4483-9a5b-95e2261318cc") },
  { name: "Implement Load Balancing on Compute Engine", badge: img("gc-loadbalancing"), href: credly("37d415a4-b1b9-4fa0-b649-031309f9e3df") },
];

export const aws = [
  { name: "Generative AI Foundations", badge: img("aws-genai-badge"), certificate: img("aws-genai") },
  { name: "Data Engineering", badge: img("aws-data-engineering-badge"), certificate: img("aws-data-engineering") },
  { name: "Cloud Security Foundations", badge: img("aws-cloud-security-badge"), certificate: img("aws-cloud-security") },
  { name: "Cloud Developing", badge: img("aws-cloud-developing-badge"), certificate: img("aws-cloud-developing") },
];

export const cisco = [
  { name: "Ethical Hacker", when: "Badge · Nov 2026", badge: img("cisco-ethical-hacker"), href: credly("d7f76550-cc3e-4b36-84c1-c44fbe2064f4") },
  { name: "Networking Basics", when: "Oct 2025", certificate: img("cisco-networking-basics") },
  { name: "Python Essentials 1", when: "Badge · Nov 2023", badge: img("cisco-python-essentials-1"), href: credly("f269a77e-4dba-49c2-938a-5c9ffe1259ef") },
];

export const unity = {
  name: "Unity Essentials",
  when: "Mar 2025",
  badge: img("unity-essentials"),
  href: credly("ad522c1c-2125-4bac-8d65-0ff9360dbb8b"),
};

export const holopin = [
  { name: "Hacktoberfest 2023", badge: img("hacktoberfest-2023") },
  { name: "DigitalOcean Hacktoberfest", badge: img("digitalocean-hacktoberfest") },
];

export const courses = [
  { name: "Software Engineering virtual experience", issuer: "Forage, Goldman Sachs", when: "Aug 2024", certificate: img("forage-goldman") },
  { name: "On-Premise Sales virtual experience", issuer: "Forage, Red Bull", when: "Jul 2024", certificate: img("forage-redbull") },
  { name: "SQL Bootcamp", issuer: "LetsUpgrade", when: "Dec 2024", certificate: img("letsupgrade-sql") },
  { name: "Real-Time Operating Systems: Design and Implementation", issuer: "Udemy", when: "Nov 2024", certificate: img("udemy-rtos") },
  { name: "Data Structures Demystified: A Beginner's Journey", issuer: "Udemy", when: "Nov 2024", certificate: img("udemy-dsa") },
  { name: "Deep Learning with PyTorch: Zero to GANs", issuer: "Jovian", when: "Jan 2021", certificate: img("jovian-gans") },
  { name: "Data Analysis with Python: Zero to Pandas", issuer: "Jovian", when: "Oct 2020", certificate: img("jovian-pandas") },
];

export const hackathons = [
  { name: "Guidewire DEVTrails University Hackathon", issuer: "Guidewire and EY", when: "2026", certificate: img("devtrails") },
  { name: "Cryptic Hunt, graVITas", issuer: "VIT", when: "Sep 2025", certificate: img("cryptic-hunt") },
  { name: "Uzhavu Hackathon, Shaastra", issuer: "IIT Madras", when: "2025", certificate: img("iitm-uzhavu") },
  { name: "Flipkart GRiD 6.0", issuer: "Flipkart, via Unstop", when: "2024", certificate: img("flipkart-grid") },
  { name: "StrategiX national case challenge", issuer: "SVNIT, via Unstop", when: "2024", certificate: img("strategix") },
  { name: "Hack Fusion", issuer: "Unstop", when: "Mar 2024" },
];

export const organised = [
  { name: "Semicolon 10.0", issuer: "SRM Hackathon", certificate: img("semicolon10") },
  { name: "IdeaNova", issuer: "NSCC SRM", certificate: img("ideanova") },
  { name: "Inaugural ceremony", issuer: "IEEE CS SRM", certificate: img("ieee-inaugural") },
  { name: "Art of GenAI", issuer: "ACM SIGCHI", certificate: img("art-of-genai") },
  { name: "Pythoneers", issuer: "ACM SIGCHI", certificate: img("pythoneers") },
  { name: "Bytes of Wisdom", issuer: "IEEE CS SRM", certificate: img("bytes-of-wisdom") },
];

export const otherEvents = [
  { name: "YLS MUN, High Commendation", issuer: "Jul 2024", certificate: img("ylsmun") },
  { name: "SOEL MUN", issuer: "Mar 2024", certificate: img("soelmun") },
  { name: "Snapchat Opinion Leader Workshop", issuer: "Aaruush '23" },
  { name: "Internshala Student Partner", issuer: "2021" },
  { name: "React front-end and PHP workshops", issuer: "Skyy Rider, 2021" },
];

export const counts = {
  cert: 1,
  badge: googleCloud.length + aws.length + cisco.length + 1 + holopin.length,
  course: courses.length,
  event: hackathons.length,
  organised: organised.length + otherEvents.length,
};

export const total = Object.values(counts).reduce((sum, n) => sum + n, 0);
