import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, LayoutGrid } from "lucide-react";
import { projects } from "../data/projects";
import ProjectGallery from "../components/ProjectGallery.jsx";
import { ProjectArtwork } from "../components/ProjectCard.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import NotFound from "./NotFound.jsx";

// One case-study section as a tile. The first section spans the
// full width so the page opens with the context.
function CaseStudyTile({ section, wide, lead }) {
  const hasTitledPoints = section.points?.some((point) => point.title);

  return (
    <section
      className={`tile bx-case ${wide ? "span-4" : "span-2"} ${lead ? "is-lead" : ""}`}
    >
      <h2 className="bx-case-title">{section.title}</h2>

      {section.body?.map((paragraph) => (
        <p key={paragraph} className="bx-case-text">
          {paragraph}
        </p>
      ))}

      {section.points?.length > 0 &&
        (hasTitledPoints ? (
          <div className="bx-case-cards">
            {section.points.map((point) => (
              <div key={point.title ?? point}>
                <strong>{point.title}</strong>
                <span>{point.text}</span>
              </div>
            ))}
          </div>
        ) : (
          <ul className="bx-case-points">
            {section.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        ))}

      {section.stats?.length > 0 && (
        <dl className="bx-case-stats">
          {section.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.value}</dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}

export default function ProjectDetail() {
  const { id } = useParams();
  const [galleryOpen, setGalleryOpen] = useState(false);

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
  // The last project loops back to the first, so there's always a next one.
  const nextProject = projects[(currentIndex + 1) % projects.length];

  const caseStudy = project.caseStudy?.length
    ? project.caseStudy
    : [{ title: "Overview", body: [project.description] }];

  // The gallery always opens on the project's cover artwork.
  const galleryItems = [
    {
      type: "custom",
      caption: "Cover artwork",
      content: (
        <div
          className={`project-detail-art artwork-${project.tone}`}
          role="img"
          aria-label={`Cover artwork for ${project.title}`}
        >
          <div className="project-detail-art-title">{project.title}</div>
        </div>
      ),
    },
    ...(project.gallery ?? []),
  ];

  // An odd number of case-study tiles after the first leaves a gap,
  // so the last one stretches across the row.
  const restCount = caseStudy.length - 1;

  return (
    <main className="container project-page">
      <div className="bx-grid">
        {/* Title */}
        <section className={`tile span-2 bx-project-intro artwork-${project.tone}`}>
          <div className="bx-project-nav">
            <Link to="/work" className="bx-back">
              <ArrowLeft size={15} aria-hidden="true" /> All work
            </Link>
            <Link to={nextProject.href} className="bx-button is-small">
              Next: {nextProject.title}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div>
            <p className="bx-project-meta">
              {project.category} · {project.year}
            </p>
            <h1 className="bx-project-title">{project.title}</h1>
            <p className="bx-project-summary">
              {project.summary ?? project.description}
            </p>

            {project.links?.length > 0 && (
              <div className="bx-actions">
                {project.links.map((link, linkIndex) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`bx-button ${linkIndex === 0 ? "is-dark" : ""}`}
                  >
                    {link.label}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Lead image; opens the gallery */}
        <div className="tile span-2 bx-project-shot">
          {project.cover ? (
            <img src={project.cover.src} alt={project.cover.alt} />
          ) : (
            <ProjectArtwork project={project} />
          )}

          {galleryItems.length > 1 && (
            <>
              <button
                type="button"
                className="bx-shot-overlay"
                onClick={() => setGalleryOpen(true)}
                tabIndex={-1}
                aria-hidden="true"
              >
                <span className="bx-button">
                  <LayoutGrid size={16} aria-hidden="true" /> Show more photos
                </span>
              </button>

              <button
                type="button"
                className="bx-button bx-shot-count"
                onClick={() => setGalleryOpen(true)}
              >
                <LayoutGrid size={15} aria-hidden="true" />
                View gallery ({galleryItems.length})
              </button>
            </>
          )}
        </div>

        {/* Key facts */}
        {project.facts?.length > 0 && (
          <dl className="span-4 bx-facts">
            {project.facts.map((fact) => (
              <div key={fact.label} className="tile bx-fact">
                <dt className="tile-label">{fact.label}</dt>
                <dd className="bx-fact-value">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {/* Case study */}
        {caseStudy.map((section, sectionIndex) => (
          <CaseStudyTile
            key={section.title}
            section={section}
            lead={sectionIndex === 0}
            wide={
              sectionIndex === 0 ||
              (restCount % 2 === 1 && sectionIndex === caseStudy.length - 1)
            }
          />
        ))}

        {/* Stack */}
        {project.stack?.length > 0 && (
          <section className="tile span-4 bx-stack">
            <h2 className="bx-case-title">Built with</h2>
            <div className="bx-stack-groups">
              {project.stack.map((group) => (
                <div key={group.group}>
                  <p className="tile-label">{group.group}</p>
                  <div className="bx-chips">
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
          <p className="tile span-4 bx-note-text">{project.note}</p>
        )}
      </div>

      <ProjectGallery
        items={galleryItems}
        projectTitle={project.title}
        open={galleryOpen}
        onClose={() => setGalleryOpen(false)}
      />
    </main>
  );
}
