
import { ArrowUpRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import { site } from "../data/site.js";

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-copy-block">
            <h2 className="footer-title serif">
              Get in touch
            </h2>
            <p className="footer-note">
              If you're hiring, want to build something together, or have
              a question about one of these projects, email me.
            </p>
          </div>

          <a href={`mailto:${site.email}`} className="footer-contact">
            {site.email}
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="footer-bottom">
          <span className="footer-copyright">
            © {new Date().getFullYear()} Dhruv Jha
          </span>

          <div className="footer-socials">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={17} />
            </a>

            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={17} />
            </a>

            <a href={`mailto:${site.email}`} aria-label="Email">
              <Mail size={17} />
            </a>

            <a
              href={site.resume}
              target="_blank"
              rel="noreferrer"
              aria-label="Résumé"
            >
              <FileText size={17} />
            </a>
          </div>

          <a className="back-top" href="#top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
