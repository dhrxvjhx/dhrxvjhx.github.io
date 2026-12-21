import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

export default function NotFound({
  title = "There's nothing at this address.",
  message = "The link may be mistyped, or the page may have moved.",
}) {
  useDocumentTitle("Page not found");

  return (
    <main className="not-found container">
      <div className="not-found-inner">
      <span className="section-label">404</span>

      <h1 className="not-found-title">Page not found</h1>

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
      </div>
    </main>
  );
}
