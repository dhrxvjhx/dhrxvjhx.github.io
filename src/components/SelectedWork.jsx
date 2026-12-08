import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";
import { ProjectCardContent } from "./ProjectCard.jsx";

// Projects marked `featured` in projects.ts, in that order.
const featured = projects
  .filter((project) => project.featured)
  .sort((a, b) => a.featured - b.featured);

export default function SelectedWork() {
  if (!featured.length) return null;

  return (
    <section className="section selected-work" aria-labelledby="selected-work-title">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="section-label">Selected work</span>
            <h2 className="section-title serif" id="selected-work-title">
              Things I&apos;ve <span className="title-muted">built.</span>
            </h2>
          </div>

          <Link className="arrow-link" to="/work">
            All {String(projects.length).padStart(2, "0")} projects
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="selected-work-grid">
          {featured.map((project) => (
            <article className="work-project-card" key={project.number}>
              <ProjectCardContent project={project} headingLevel="h3" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
