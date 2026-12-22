import { ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { site } from "../data/site.js";
import BrandGlitch from "./BrandGlitch.jsx";

const links = [
  { label: "Home", href: "/", type: "route" },
  { label: "Work", href: "/work", type: "route" },
  { label: "About", href: "/about", type: "route" },
  { label: "Résumé", href: site.resume, type: "external" },
];

function isActive(pathname, href) {
  if (href === "/") return pathname === "/";
  // The certifications page is part of About.
  if (href === "/about" && pathname.startsWith("/certifications")) return true;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <header className="navbar" id="top">
      <div className="container navbar-inner">
        <Link className="brand" to="/" aria-label="Dhruv Jha (dhrxvjhx), home">
          <BrandGlitch />
        </Link>

        <nav className="nav-pills" aria-label="Main navigation">
          {links.map((link) =>
            link.type === "route" ? (
              <Link
                key={link.label}
                to={link.href}
                aria-current={isActive(pathname, link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ) : (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                {link.label}
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            )
          )}
        </nav>
      </div>
    </header>
  );
}
