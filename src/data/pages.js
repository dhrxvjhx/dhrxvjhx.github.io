// Titles and descriptions for search results and link previews.
// Used by the pages at runtime and by vite.config.js at build time.
export const SITE_URL = "https://dhrxvjhx.github.io";
export const SITE_NAME = "Dhruv Jha";
export const DEFAULT_TITLE = `${SITE_NAME} — Engineering, product and experiments`;
export const DEFAULT_DESCRIPTION =
  "Portfolio of Dhruv Jha, a computer science student working across software engineering, product, AI and geospatial research, and immersive experiences.";

export const pages = {
  work: {
    title: "Work",
    description:
      "Selected projects by Dhruv Jha: web apps, cloud security, geospatial research, insurance tech and VR experiences.",
  },
  about: {
    title: "About",
    description:
      "About Dhruv Jha: computer science student at SRM and IIT Madras, with internships at Kotak 811 and Cygnet and leadership roles at Aaruush and SRMMUN.",
  },
  certifications: {
    title: "Certifications and badges",
    description:
      "Dhruv Jha's certifications and badges: Oracle Cloud Infrastructure, Cisco, Google Cloud and AWS Academy, plus courses, hackathons and events, with the real certificates.",
  },
};

export function fullTitle(title) {
  return title ? `${title} — ${SITE_NAME}` : DEFAULT_TITLE;
}
