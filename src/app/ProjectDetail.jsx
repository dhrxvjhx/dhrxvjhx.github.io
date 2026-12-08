import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";
import ProjectGallery from "../components/ProjectGallery.jsx";
import { ProjectArtwork } from "../components/ProjectCard.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import NotFound from "./NotFound.jsx";

function CaseStudySection({ section }) {
  return (
    <section className="project-detail-overview">
      <div>
        <span className="section-label">{section.label}</span>
        <h2 className="serif">{section.title}</h2>
      </div>

      <div className="project-case-body">
        {section.body?.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        {section.points?.length > 0 && (
          <ul className="project-case-points">
            {section.points.map((point) => (
              <li key={point.title ?? point}>
                {point.title ? (
                  <>
                    <strong>{point.title}</strong>
                    <span>{point.text}</span>
                  </>
                ) : (
                  <span>{point}</span>
                )}
              </li>
            ))}
          </ul>
        )}

        {section.stats?.length > 0 && (
          <dl className="project-case-stats">
            {section.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="serif">{stat.value}</dt>
                <dd>{stat.label}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}

export default function ProjectDetail() {
  const { id } = useParams();

  const project = projects.find(
    (item) => item.number === String(id).padStart(2, "0")
  );

  useDocumentTitle(
    project ? project.title : "Page not found",
    project ? project.summary ?? project.description : undefined
  );

  if (!project) {
    return <NotFound title="There's no project at this address." />;
  }

  const currentIndex = projects.findIndex(
    (item) => item.number === project.number
  );

  const previousProject =
    currentIndex > 0 ? projects[currentIndex - 1] : null;

  // The last project loops back to the first, so there's always a next one.
  const nextProject = projects[(currentIndex + 1) % projects.length];

  const caseStudy = project.caseStudy ?? [];

  const signatureArtwork = (
    <div
      className={`project-detail-art artwork-${project.tone}`}
      role="img"
      aria-label={`Signature artwork for ${project.title}`}
    >
      <span className="artwork-index">
        {project.number} / SELECTED WORK
      </span>

      <div className="project-detail-art-title serif">
        {project.title}
      </div>

      <span className="project-detail-art-caption">
        AN EXPLORATION IN {project.category}
      </span>
    </div>
  );

  const galleryItems = [
    {
      type: "custom",
      content: signatureArtwork,
      caption: `${project.title} — signature artwork`,
    },
    ...(project.gallery ?? []),
  ];

  return (
    <main className="project-detail">
      {/* Project introduction */}
      <section className="project-detail-hero container">
        <Link to="/work" className="project-back">
          <ArrowLeft size={16} />
          <span>Back to selected work</span>
        </Link>

        <div className="project-detail-topline">
          <span className="section-label">
            PROJECT / {project.number}
          </span>
          <span className="eyebrow">{project.year}</span>
        </div>

        <div className="project-detail-intro">
          <div className="project-detail-intro-main">
            <p className="eyebrow">{project.category}</p>

            <h1 className="project-detail-title serif">
              {project.title}
            </h1>

            <p className="project-detail-description">
              {project.summary ?? project.description}
            </p>

            <div className="project-detail-tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>

          <aside className="project-detail-aside">
            {project.facts?.length > 0 && (
              <dl className="project-detail-facts">
                {project.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="eyebrow">{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {project.links?.length > 0 && (
              <div className="project-detail-links">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label}
                    <ArrowUpRight size={15} />
                  </a>
                ))}
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* Gallery — the signature artwork is always the first slide */}
      <ProjectGallery
        items={galleryItems}
        projectTitle={project.title}
        label="Gallery"
        showTitle={false}
      />

      <section className="container project-detail-content">
        {/* Case study — falls back to the short description */}
        {caseStudy.length > 0 ? (
          caseStudy.map((section) => (
            <CaseStudySection key={section.title} section={section} />
          ))
        ) : (
          <CaseStudySection
            section={{
              label: "Overview",
              title: "The idea behind it.",
              body: [project.description],
            }}
          />
        )}

        {project.stack?.length > 0 && (
          <section className="project-detail-overview">
            <div>
              <span className="section-label">
                Technologies & disciplines
              </span>
              <h2 className="serif">How it comes together.</h2>
            </div>

            <div className="project-case-stack">
              {project.stack.map((group) => (
                <div key={group.group}>
                  <span className="eyebrow">{group.group}</span>
                  <div className="project-detail-tags">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {project.note && (
          <p className="project-case-note">{project.note}</p>
        )}

        {/* Next project */}
        <nav className="project-next" aria-label="More projects">
          <span className="section-label">Next project</span>

          <Link className="project-next-card" to={nextProject.href}>
            <div className="project-next-art">
              <ProjectArtwork project={nextProject} />
            </div>

            <div className="project-next-copy">
              <span className="eyebrow">
                {nextProject.number} / {nextProject.category}
              </span>
              <h2 className="project-next-title serif">
                {nextProject.title}
              </h2>
              <p>{nextProject.description}</p>
              <span className="project-next-cta">
                View project
                <ArrowUpRight size={16} />
              </span>
            </div>
          </Link>

          <div className="project-next-links">
            {previousProject && (
              <Link to={previousProject.href}>
                <ArrowLeft size={16} />
                Previous: {previousProject.title}
              </Link>
            )}

            <Link to="/work">
              Browse all projects
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </nav>
      </section>
    </main>
  );
}
