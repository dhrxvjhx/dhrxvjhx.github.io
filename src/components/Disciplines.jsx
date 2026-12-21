
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import { archive } from "../data/archive.js";

// Number of projects tagged with a discipline on the Work page.
function projectCount(discipline) {
  return projects.filter((project) =>
    (project.disciplines ?? [project.discipline]).includes(discipline)
  ).length;
}

const categories = [
  {
    title: "Web Development",
    description: "Full-stack apps and APIs: ReValue, ClaimShield and CloudGuard.",
    slug: "web-development",
    discipline: "web-development",
    artwork: "web",
  },
  {
    title: "UI / UX Design",
    description: "Interfaces and design systems.",
    slug: "ui-ux",
    discipline: "ui-ux-design",
    artwork: "ui",
  },
  {
    title: "Immersive Experiments",
    description: "A VR app that reacts to your heart rate, and Snapchat lenses since 2020.",
    slug: "immersive",
    discipline: "immersive-experiments",
    artwork: "immersive",
  },
  {
    title: "Product Design",
    description: "Working out what to build and who it's for, as in ReValue and ClaimShield.",
    slug: "product-design",
    discipline: "product-design",
    artwork: "product",
  },
  {
    title: "AI & Research",
    description: "A wildfire spread model for Nainital, written up as a paper in July 2026.",
    slug: "ai-research",
    discipline: "ai-research",
    artwork: "research",
  },
];

function CategoryArtwork({ artwork }) {
  return (
    <div className={`category-artwork category-artwork-${artwork}`}>
      <div className="category-artwork-grid" />

      {artwork === "web" && (
        <div className="category-browser">
          <div className="category-browser-bar">
            <i />
            <i />
            <i />
          </div>
          <div className="category-browser-body">
            <div className="category-code-lines">
              <i /><i /><i /><i /><i />
            </div>
            <div className="category-code-visual">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      )}

      {artwork === "ui" && (
        <div className="category-ui-canvas">
          <div className="category-ui-sidebar">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="category-ui-main">
            <div className="category-ui-heading" />
            <div className="category-ui-subheading" />
            <div className="category-ui-panel">
              <span />
              <span />
              <span />
            </div>
            <div className="category-ui-footer">
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      )}

      {artwork === "immersive" && (
        <div className="category-immersive-scene">
          <div className="category-orbit orbit-one" />
          <div className="category-orbit orbit-two" />
          <div className="category-orbit orbit-three" />
          <div className="category-immersive-object" />
        </div>
      )}

      {artwork === "product" && (
        <div className="category-product-scene">
          <div className="category-product-plane plane-back" />
          <div className="category-product-plane plane-middle" />
          <div className="category-product-plane plane-front" />
        </div>
      )}

      {artwork === "research" && (
        <div className="category-research-scene">
          {Array.from({ length: 8 }, (_, index) => (
            <div
              className="category-contour"
              key={index}
              style={{ "--contour-index": index }}
            />
          ))}
          <div className="category-research-point" />
        </div>
      )}
    </div>
  );
}

function CategoryCard({ category }) {
  const count = projectCount(category.discipline);

  return (
    <Link
      className="category-card"
      to={`/work#${category.slug}`}
      aria-label={`Explore ${category.title}`}
    >
      <div className="category-card-visual">
        <CategoryArtwork artwork={category.artwork} />
        <span className="category-card-arrow">
          <ArrowUpRight size={18} />
        </span>
      </div>

      <h3>{category.title}</h3>
      <p>{category.description}</p>
      {count > 0 && (
        <span className="category-card-count">
          {count} {count === 1 ? "project" : "projects"}
        </span>
      )}
    </Link>
  );
}

function ExploreCard() {
  return (
    <Link className="category-card explore-card" to="/work">
      <div className="explore-card-visual">
        <div className="explore-card-message">
          <span className="serif">Everything</span>
          <p>
            {projects.length} projects, plus {archive.length} older ones going
            back to the VS Code themes I made in 2021.
          </p>
        </div>

        <div className="explore-card-footer">
          <span>See all work</span>
          <ArrowUpRight size={19} />
        </div>
      </div>

      <h3>All work</h3>
      <p>Filter by any of the areas on this page.</p>
    </Link>
  );
}

export default function Disciplines() {
  return (
    <section className="section work-section" id="work">
      <div className="container">
        <div className="section-heading">
          <div>
            <h2 className="section-title serif">What I work on</h2>
          </div>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
          <ExploreCard />
        </div>
      </div>
    </section>
  );
}
