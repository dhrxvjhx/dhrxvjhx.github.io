import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

// Signature artwork for a project card, drawn with CSS.
export function ProjectArtwork({ project }) {
  return (
    <div
      className={`work-artwork artwork-${project.tone}`}
      aria-label={`${project.title} abstract artwork`}
      role="img"
    >
      <span className="artwork-index">
        {project.number} / SELECTED WORK
      </span>

      {project.type === "product" && (
        <div className="product-art">
          <div className="product-topline">
            <span>RESOURCE / REUSE</span>
            <span>01—26</span>
          </div>
          <div className="product-circle">
            <span className="product-symbol">↗</span>
          </div>
          <div className="product-bottomline">
            <span>DESIGNED FOR BETTER SYSTEMS</span>
            <span>01</span>
          </div>
        </div>
      )}

      {project.type === "systems" && (
        <div className="systems-art">
          <div className="systems-orbit orbit-a" />
          <div className="systems-orbit orbit-b" />
          <div className="systems-core">AI</div>
          <span className="systems-node node-a">RISK</span>
          <span className="systems-node node-b">CLOUD</span>
          <span className="systems-node node-c">SIGNAL</span>
        </div>
      )}

      {project.type === "research" && (
        <div className="terrain-art">
          <div className="terrain-ring ring-a" />
          <div className="terrain-ring ring-b" />
          <div className="terrain-ring ring-c" />
          <span className="terrain-point" />
          <span className="terrain-coordinate">
            29°23' N / 79°27' E
          </span>
        </div>
      )}

      {project.type === "trigger" && (
        <div className="trigger-art">
          <span className="trigger-label">RAINFALL / MM·HR</span>
          <div className="trigger-bars">
            {[18, 26, 22, 38, 54, 71, 63, 41, 29, 20].map((height, index) => (
              <i
                key={index}
                className={height > 45 ? "is-over" : ""}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          <span className="trigger-threshold">
            <span>THRESHOLD 45</span>
          </span>
          <span className="trigger-caption">TRIGGER → PAYOUT</span>
        </div>
      )}

      {project.type === "experiments" && (
        <div className="immersive-art">
          <div className="immersive-shape shape-a" />
          <div className="immersive-shape shape-b" />
          <div className="immersive-shape shape-c" />
          <span className="immersive-caption">
            PERCEPTION / SPACE / SELF
          </span>
        </div>
      )}
    </div>
  );
}

// The inside of a project card: artwork, meta, title, description, tags.
// Shared by the Work page and the homepage's selected work.
export function ProjectCardContent({ project, headingLevel = "h2" }) {
  const Heading = headingLevel;

  return (
    <>
      <Link
        className="work-project-visual"
        to={project.href || "/work"}
        aria-label={`Explore ${project.title}`}
      >
        <ProjectArtwork project={project} />
        <span className="work-project-open">
          <ArrowUpRight size={18} />
        </span>
      </Link>

      <div className="work-project-meta">
        <span className="eyebrow">{project.category}</span>
        <span className="work-project-year">{project.year}</span>
      </div>

      <Heading className="work-project-title">{project.title}</Heading>
      <p className="work-project-description">
        {project.description}
      </p>

      <div className="work-project-tags">
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </>
  );
}
