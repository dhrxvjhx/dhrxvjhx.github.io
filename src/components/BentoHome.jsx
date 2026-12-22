import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { site } from "../data/site.js";
import NowBuilding from "./NowBuilding.jsx";
import HeroArt from "./HeroArt.jsx";

// The homepage: one grid of tiles. Every number here is verified;
// see the matching project in src/data/projects.ts for sources.
export default function BentoHome() {
  return (
    <div className="container">
      <div className="bx-grid bx-home">
        {/* Introduction */}
        <section className="tile bx-intro span-2 row-2">
          <div className="bx-intro-who">
            <img
              className="bx-avatar"
              src="/dhruv.webp"
              alt="Dhruv Jha"
              width="56"
              height="56"
            />
            <div>
              <p className="bx-intro-name">Dhruv Jha</p>
              <p className="bx-intro-place">Chennai · from Ahmedabad</p>
            </div>
          </div>

          <div>
            <h1 className="bx-intro-title">
              I build <em className="type-serif">web apps,</em> and the{" "}
              <em className="type-serif">AR lenses</em> people play with.
            </h1>
            <p className="bx-intro-text">
              Final-year CS at SRMIST, product intern at Kotak 811 earlier
              this year, looking for full-stack and SWE roles.
            </p>
            <div className="bx-actions">
              <Link className="bx-button is-dark" to="/work">
                See all work
              </Link>
              <a className="bx-button" href={`mailto:${site.email}`}>
                Email me
              </a>
            </div>
          </div>
        </section>

        {/* ReValue */}
        <Link className="tile tile-link t-green bx-revalue span-2" to="/work/1">
          <div className="bx-tile-head">
            <span className="bx-tile-title">ReValue</span>
            <span className="bx-tile-kicker">Campus recycling app →</span>
          </div>
          <p className="bx-tile-text">
            Points come only from weight an agent checks at the door.
          </p>
          <img
            className="bx-revalue-shot"
            src="/projects/revalue/phones.webp"
            alt="ReValue student, agent and admin screens on phones"
            width="1600"
            height="1000"
          />
        </Link>

        {/* The orbital artwork from the old hero lives on as a tile */}
        <div className="tile t-art bx-art">
          <HeroArt />
        </div>

        {/* Fear Therapy */}
        <Link className="tile tile-link t-butter bx-stat" to="/work/4">
          <span className="tile-label">Fear Therapy · VR</span>
          <div>
            <p className="bx-stat-number">130+</p>
            <p className="bx-tile-text">
              people tried it at Twin Tech Expo. It reacts to your heart
              rate.
            </p>
          </div>
        </Link>

        {/* Proof numbers */}
        <div className="bx-proof span-4">
          <a className="tile tile-link bx-proof-tile" href={site.github} target="_blank" rel="noreferrer">
            <span className="bx-proof-number">386</span>
            <span className="bx-proof-label">
              GitHub contributions
              <span>in the last year ↗</span>
            </span>
          </a>
          <Link className="tile tile-link bx-proof-tile" to="/certifications">
            <span className="bx-proof-number">39</span>
            <span className="bx-proof-label">
              certificates and badges
              <span>Oracle, Cisco, Google, AWS →</span>
            </span>
          </Link>
          <Link className="tile tile-link bx-proof-tile" to="/work/6">
            <span className="bx-proof-number">14</span>
            <span className="bx-proof-label">
              Snapchat lenses
              <span>published, 2020 to 2024 →</span>
            </span>
          </Link>
          <Link className="tile tile-link bx-proof-tile" to="/work#earlier-work">
            <span className="bx-proof-number">2K+</span>
            <span className="bx-proof-label">
              VS Code installs
              <span>for my One-Winter theme →</span>
            </span>
          </Link>
        </div>

        {/* What I'm building now */}
        <NowBuilding className="span-4" />

        {/* ClaimShield */}
        <Link className="tile tile-link t-navy bx-claimshield span-2" to="/work/5">
          <div>
            <span className="tile-label">Hackathon · DEVTrails 2026</span>
            <p className="bx-tile-title">ClaimShield</p>
            <p className="bx-tile-text">
              Insurance for delivery workers that pays out on its own. I
              led the team to the preliminary final.
            </p>
          </div>
          <img
            src="/projects/claimshield/cls-engine.webp"
            alt="ClaimShield slide showing a Contextual Legitimacy Score of 94"
            width="1600"
            height="900"
            loading="lazy"
          />
        </Link>

        {/* Internships */}
        <Link className="tile tile-link bx-list" to="/about">
          <span className="tile-label">Work</span>
          <p>
            <strong>Kotak 811</strong>
            <span>Product intern · Jan – Mar 2026</span>
          </p>
          <p>
            <strong>Cygnet</strong>
            <span>Built JPoxyMFG · Jun – Oct 2025</span>
          </p>
        </Link>

        {/* Snap lenses */}
        <Link className="tile tile-link t-yellow bx-snap" to="/work/6">
          <img
            src="/projects/snap-lenses/snapcode.webp"
            alt="Snapcode for one of Dhruv's Snapchat lenses"
            width="96"
            height="96"
            loading="lazy"
          />
          <div>
            <p className="bx-tile-title is-small">Scan me</p>
            <p className="bx-tile-text">
              Snapchat lenses I made, 2020 to 2024
            </p>
          </div>
        </Link>

        {/* Wildfire */}
        <Link className="tile tile-link t-ink bx-stat" to="/work/3">
          <span className="tile-label">Wildfire Intelligence · Research</span>
          <div>
            <p className="bx-stat-number is-words">
              Paper <em className="type-serif">submitted</em>
            </p>
            <p className="bx-tile-text">July 2026 · fire spread in Nainital</p>
          </div>
        </Link>

        {/* CloudGuard */}
        <Link className="tile tile-link bx-note" to="/work/2">
          <span className="tile-label">CloudGuard AI · Full stack + ML</span>
          <p>
            Finds cloud misconfigurations and ranks them with an Isolation
            Forest risk model.
          </p>
        </Link>

        {/* Earlier work */}
        <Link className="tile tile-link bx-note" to="/work#earlier-work">
          <span className="tile-label">Where it started · 2021</span>
          <p>VS Code themes with 2,000+ and 1,100+ installs.</p>
        </Link>

        {/* Leadership */}
        <Link className="tile tile-link t-lilac bx-list" to="/about">
          <span className="tile-label">Outside of code</span>
          <p>
            <strong>SRMMUN</strong>
            <span>President until April 2026: a 150-member committee, 400+ attendees</span>
          </p>
          <p>
            <strong>Aaruush A'26</strong>
            <span>Joint secretary & outreach organiser</span>
          </p>
        </Link>
      </div>

      <p className="bx-more">
        <Link to="/work">
          All projects <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </p>
    </div>
  );
}
