
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero container">
      <div className="hero-topline">
        <span className="hero-location">Chennai, India</span>
      </div>

      <div className="hero-main">
        <div className="hero-copy">
          <h1 className="hero-title">Dhruv Jha</h1>
          <p className="hero-role serif">
            Full-stack developer, final-year CS student at SRM
          </p>

          <div className="hero-bottom">
            <p className="hero-description">
              I build web apps end to end, from the database to the
              interface. I've also spent three months as a product intern
              at Kotak 811, written a wildfire simulation that became a
              research paper, and made Snapchat AR lenses since 2020.
            </p>

            <Link to="/work" className="hero-cta">
              <span>See my work</span>
              <span className="cta-icon">
                <ArrowUpRight size={17} />
              </span>
            </Link>
          </div>
        </div>

        <div
          className="hero-art"
          aria-label="Abstract geometric artwork"
        >
          <div className="art-grid" />
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-orbit orbit-three" />
          <div className="art-core">
            <span>D</span>
          </div>
          <div className="art-coordinate coordinate-top">
            12°48.97' N
          </div>
          <div className="art-coordinate coordinate-bottom">
            80°02.45' E
          </div>
        </div>
      </div>

      <div className="hero-foot">
        <span className="eyebrow">Looking for full-stack and SWE roles</span>

        <a
          href="#work"
          className="scroll-cue"
          aria-label="Scroll to selected work"
        >
          <ArrowDown size={15} />
        </a>

        <a className="hero-foot-right" href="#contact">
          Get in touch
        </a>
      </div>
    </section>
  );
}
