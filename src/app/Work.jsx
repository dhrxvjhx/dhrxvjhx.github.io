import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { projects } from "../data/projects";
import { ProjectCardContent } from "../components/ProjectCard.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import { pages } from "../data/pages.js";

const filters = [
  { label: "All work", value: "all" },
  { label: "Web Development", value: "web-development" },
  { label: "UI / UX Design", value: "ui-ux-design" },
  { label: "Immersive Experiments", value: "immersive-experiments" },
  { label: "Product Design", value: "product-design" },
  { label: "AI & Research", value: "ai-research" },
];

// Maps discipline-card URL hashes to the filter values used here.
const disciplineSlugMap = {
  "web-development": "web-development",
  "ui-ux": "ui-ux-design",
  "immersive": "immersive-experiments",
  "product-design": "product-design",
  "ai-research": "ai-research",
};

function ProjectCard({ project, index }) {
  return (
    <motion.article
      className="work-project-card"
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.32, delay: index * 0.035 }}
    >
      <ProjectCardContent project={project} />
    </motion.article>
  );
}

const years = projects.map((project) => Number.parseInt(project.year, 10));
const yearRange = `${Math.min(...years)}—${Math.max(...years)}`;

function filterFromHash(hash) {
  const slug = decodeURIComponent(hash.replace(/^#/, ""));
  return disciplineSlugMap[slug] ?? "all";
}

export default function Work() {
  useDocumentTitle(pages.work.title, pages.work.description);

  const location = useLocation();
  const [activeFilter, setActiveFilter] = useState(() =>
    filterFromHash(location.hash)
  );
  const [previousHash, setPreviousHash] = useState(location.hash);

  // Select the correct filter when the URL hash changes, e.g. when
  // arriving through a discipline card on the homepage.
  if (location.hash !== previousHash) {
    setPreviousHash(location.hash);
    setActiveFilter(filterFromHash(location.hash));
  }

  // Scroll to the project index when arriving with a discipline hash.
  useEffect(() => {
    if (location.hash) {
      requestAnimationFrame(() => {
        document.getElementById("project-index")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    }
  }, [location.hash]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;

    return projects.filter((project) => {
      const disciplines = project.disciplines ?? [project.discipline];
      return disciplines.includes(activeFilter);
    });
  }, [activeFilter]);

  return (
    // Respect the visitor's "reduce motion" system setting.
    <MotionConfig reducedMotion="user">
      <main className="work-page">
        <section className="work-page-hero">
          <div className="container">
            <div className="work-page-topline">
              <span className="section-label">
                A selection of things made
              </span>
              <span className="eyebrow">INDEX / {yearRange}</span>
            </div>

            <h1 className="work-page-title serif">
              Work in
              <br />
              <span>progress,</span> and beyond.
            </h1>

            <div className="work-page-intro">
              <p>
                A collection of applications, research, interfaces and
                experiments shaped by curiosity and the process of making.
              </p>

              <a href="#project-index" className="work-page-jump">
                Browse the index <ArrowDownRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="work-index section" id="project-index">
          <div className="container">
            <div className="work-index-heading">
              <div>
                <span className="section-label">Selected projects</span>
                <h2 className="section-title serif">
                  The <span className="title-muted">index.</span>
                </h2>
              </div>

              <span className="section-counter">
                {String(filteredProjects.length).padStart(2, "0")} PROJECTS
              </span>
            </div>

            <div className="work-filters" aria-label="Filter projects">
              {filters.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  className={`work-filter ${
                    activeFilter === filter.value ? "is-active" : ""
                  }`}
                  aria-pressed={activeFilter === filter.value}
                  onClick={() => {
                    setActiveFilter(filter.value);

                    // Keep the URL consistent with the selected filter.
                    const slug = Object.keys(disciplineSlugMap).find(
                      (key) => disciplineSlugMap[key] === filter.value
                    );

                    const nextHash = slug ? `#${slug}` : "";
                    window.history.replaceState(
                      window.history.state,
                      "",
                      `${location.pathname}${location.search}${nextHash}`
                    );
                  }}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <motion.div layout className="work-project-grid">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => (
                  <ProjectCard
                    key={project.number}
                    project={project}
                    index={index}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredProjects.length === 0 && (
              <p className="work-empty">
                Nothing in this category just yet. More work is taking shape.
              </p>
            )}
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
