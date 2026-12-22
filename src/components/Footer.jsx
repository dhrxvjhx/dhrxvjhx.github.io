import { ArrowUpRight } from "lucide-react";
import { site } from "../data/site.js";

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="tile t-blue footer-tile">
          <h2 className="footer-title">
            Hiring? <em className="type-serif">Let's talk.</em>
          </h2>

          <div className="footer-links">
            <a href={`mailto:${site.email}`} className="footer-email">
              {site.email}
            </a>
            <a href={site.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href={site.resume} target="_blank" rel="noreferrer">
              Résumé <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Dhruv Jha</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
