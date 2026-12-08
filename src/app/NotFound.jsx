import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

export default function NotFound({
  title = "This page doesn't exist.",
  message = "The link may be mistyped, or the page may have moved.",
}) {
  useDocumentTitle("Page not found");

  return (
    <main className="not-found container">
      <span className="section-label">Error / 404</span>

      <h1 className="not-found-title serif">
        Lost <span className="title-muted">in the index.</span>
      </h1>

      <p className="not-found-message">
        {title} {message}
      </p>

      <div className="not-found-links">
        <Link className="arrow-link" to="/">
          <ArrowLeft size={15} />
          Back home
        </Link>
        <Link className="arrow-link" to="/work">
          Browse all work
          <ArrowUpRight size={15} />
        </Link>
      </div>
    </main>
  );
}
