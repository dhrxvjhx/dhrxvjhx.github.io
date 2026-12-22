import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";
import { ProjectCardContent } from "../components/ProjectCard.jsx";
import { archive } from "../data/archive.js";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import NowBuilding from "../components/NowBuilding.jsx";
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

function ProjectCard({ project }) {
  return (
    <motion.article
      className="work-project-card"
      layout
      initial={false}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <ProjectCardContent project={project} />
    </motion.article>
  );
}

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
        const target =
          document.getElementById(decodeURIComponent(location.hash.slice(1))) ??
          document.getElementById("project-index");
        target?.scrollIntoView({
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
        <section className="work-page-hero container">
          <div className="tile work-hero-tile">
            <h1 className="work-page-title">Work</h1>

            <div className="work-page-intro">
              <p>
                Course projects, hackathon builds, a research paper and a
                few years of AR lenses. Each page links to the code or a
                live demo where there is one.
              </p>

              <a href="#project-index" className="work-page-jump">
                Jump to projects <ArrowDownRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="work-now container">
          <NowBuilding />
        </section>

        <section className="work-index" id="project-index">
          <div className="container">
            <div className="work-index-heading">
              <div>
                <h2 className="section-title">Projects</h2>
              </div>

              <span className="section-counter">
                {filteredProjects.length}{" "}
                {filteredProjects.length === 1 ? "project" : "projects"}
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
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.number}
                    project={project}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredProjects.length === 0 && (
              <p className="work-empty">
                Nothing here yet.
              </p>
            )}
          </div>
        </section>

        <section
          className="work-archive"
          id="earlier-work"
          aria-labelledby="work-archive-title"
        >
          <div className="container">
            <div className="tile work-archive-tile">
            <div className="section-heading">
              <div>
                <h2 className="section-title" id="work-archive-title">
                  Earlier work
                </h2>
                <p className="work-archive-intro">
                  Smaller things from school and my first year of college.
                </p>
              </div>
            </div>

            <ul className="work-archive-list">
              {archive.map((item) => (
                <li className="work-archive-row" key={item.title}>
                  <span className="work-archive-year">{item.year}</span>

                  <div className="work-archive-main">
                    <h3>
                      {item.title}
                      <span>{item.context}</span>
                    </h3>
                    <p>{item.description}</p>
                  </div>

                  <div className="work-archive-meta">
                    {item.stat && (
                      <span className="work-archive-stat">{item.stat}</span>
                    )}
                    <span className="work-archive-tags">
                      {item.tags.join(" · ")}
                    </span>
                  </div>

                  <div className="work-archive-links">
                    {item.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {link.label}
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
            </div>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
