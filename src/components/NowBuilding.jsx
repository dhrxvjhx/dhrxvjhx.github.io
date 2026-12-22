import { ArrowUpRight } from "lucide-react";

// What I'm working on right now. Swap this out for a project page once
// Dekhliya is public.
export default function NowBuilding({ className = "" }) {
  return (
    <a
      className={`tile tile-link bx-now ${className}`}
      href="https://dekhliya.app"
      target="_blank"
      rel="noreferrer"
    >
      <div className="bx-now-main">
        <span className="tile-label">Now building · Play beta</span>
        <p className="bx-tile-title">Dekhliya</p>
        <p className="bx-tile-text">
          A movie and TV tracker, my take on Trakt and Letterboxd. One
          Turborepo with an Expo app, a Next.js site and an API, and it will
          be open source.
        </p>
      </div>

      <div className="bx-now-side">
        <div className="bx-chips">
          <span>Expo</span>
          <span>Next.js</span>
          <span>Turborepo</span>
          <span>TMDB</span>
        </div>
        <p className="bx-now-status">Public launch planned for mid-January 2027</p>
        <span className="bx-now-cta">
          Join the beta <ArrowUpRight size={15} aria-hidden="true" />
        </span>
      </div>
    </a>
  );
}
