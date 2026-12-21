
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const experience = [
  {
    organization: "Kotak 811",
    role: "Product Manager Intern",
    type: "Work",
    period: "Jan – Mar 2026",
    description:
      "Worked across design, engineering, and QA on digital banking features and product requirements.",
  },
  {
    organization: "Cygnet",
    role: "Digital Transformation Intern",
    type: "Work",
    period: "Jun – Oct 2025",
    description:
      "Built JPoxyMFG, a manufacturing management system that replaced paper records and spreadsheets for a polymers manufacturer.",
  },
  {
    organization: "Aaruush, SRM",
    role: "Joint Secretary",
    type: "Leadership",
    period: "Apr 2026 – present",
    description:
      "Part of the organising core of SRM's national techno-management fest, leading outreach to 300+ colleges.",
  },
  {
    organization: "SRMMUN Society",
    role: "President",
    type: "Leadership",
    period: "May 2025 – Jul 2026",
    description:
      "Led a 150-member organising committee to host a Model UN conference of 400+ attendees.",
  },
];

const interests = [
  "Engineering",
  "Product thinking",
  "Creative technology",
  "Geospatial research",
];

export default function AboutExperience() {
  return (
    <section
      className="section about-experience-section"
      id="about"
    >
      <div className="container about-experience-layout">
        <div className="profile-column">
          <h2 className="profile-title serif">About me</h2>

          <div className="profile-copy">
            <p>
              I'm a computer science student at SRM, and I'm also doing a
              BS in Data Science through IIT Madras.
            </p>

            <p>
              Most of my projects are full-stack web apps, but I've also
              written a wildfire simulation that became a research paper,
              built a VR app with a pulse sensor, and spent a few years
              making Snapchat lenses. Earlier this year I interned as a
              product manager at Kotak 811.
            </p>

            <p>
              Outside of code, I was president of the SRMMUN Society and I
              now help run outreach for Aaruush, SRM's techno-management fest.
            </p>
          </div>

          <div className="profile-interests">
            <span className="eyebrow">
              Interested in
            </span>

            <div className="profile-interest-list">
              {interests.map((interest) => (
                <span key={interest}>{interest}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="profile-experience">
          <div className="profile-experience-heading">
            <span className="eyebrow">Work and leadership</span>
          </div>

          <div className="experience-card-grid">
            {experience.map((item) => (
              <article
                className="experience-card"
                key={item.organization}
              >
                <div className="experience-card-top">
                  <span className="experience-card-type">
                    {item.type}
                  </span>
                </div>

                <div className="experience-card-content">
                  <h3>{item.organization}</h3>
                  <p className="experience-card-role">
                    {item.role}
                  </p>
                  <p className="experience-card-description">
                    {item.description}
                  </p>
                </div>

                <span className="experience-card-period">
                  {item.period}
                </span>
              </article>
            ))}
          </div>

          <Link
            to="/about"
            className="experience-more-link"
          >
            <span>Full background</span>
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
