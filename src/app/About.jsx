
import { ArrowDownToLine } from "lucide-react";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import { pages } from "../data/pages.js";
import { site } from "../data/site.js";

const experience = [
  {
    organization: "Kotak 811",
    role: "Product Manager Intern",
    period: "Jan 2026 — Mar 2026",
    description:
      "Drafted product requirements and user stories for digital banking features in the Kotak 811 mobile app, coordinated delivery across design, engineering and QA, and tested builds against their requirements before release.",
  },
  {
    organization: "Cygnet",
    role: "Digital Transformation Intern",
    period: "Jun 2025 — Oct 2025",
    description:
      "Built JPoxyMFG, a manufacturing management system for JPoxy Polymers (Laravel, React, TypeScript, MySQL) that replaced paper records, spreadsheets and a Teams app. Designed its production, batch allocation, dispatch and invoicing modules with JWT authentication and role-based access, containerised it with Docker, and shipped features for MERN-stack enterprise apps.",
  },
  {
    organization: "Codsoft",
    role: "Web Development Intern",
    period: "Jan 2024 — Feb 2024",
    description:
      "Built responsive web interfaces and worked on backend APIs and database design for a blog management system.",
  },
];

const leadership = [
  {
    organization: "Aaruush, SRM",
    role: "Joint Secretary",
    period: "Apr 2026 — Present",
    detail:
      "Part of the 48-member organising core of SRM's national techno-management fest. As Outreach Organiser, expanded its reach to 304 colleges and international institutions.",
  },
  {
    organization: "SRMMUN Society",
    role: "President",
    period: "May 2025 — Jul 2026",
    detail:
      "Led a 150-member organising committee to host a Model UN conference of 400+ attendees, after previously heading Operations.",
  },
  {
    organization: "ACM SIGCHI, SRM",
    role: "Webmaster",
    period: "Oct 2024 — Mar 2026",
  },
  {
    organization: "Newton School Coding Club, SRM",
    role: "Associate Director",
    period: "Jun 2025 — Dec 2025",
  },
  {
    organization: "IEEE Computer Society, SRMIST",
    role: "Head of Operations",
    period: "Sep 2024 — Jun 2025",
  },
  {
    organization: "SRM Hackathon",
    role: "Sponsorship Member",
    period: "Oct 2024 — Jul 2025",
  },
];

const education = [
  {
    institution: "SRM Institute of Science and Technology",
    qualification: "B.Tech, Computer Science and Engineering",
    period: "Aug 2023 — Present",
  },
  {
    institution: "IIT Madras",
    qualification: "B.S., Data Science and Applications",
    period: "Jan 2024 — Present",
  },
  {
    institution: "Delhi Public School, Ahmedabad",
    qualification: "High School",
    period: "Apr 2021 — May 2023",
    detail:
      "Director of the Code Warriors coding club for two years, and a member of the student council.",
  },
];

const skills = [
  "JavaScript",
  "TypeScript",
  "Python",
  "Java",
  "C / C++",
  "C#",
  "PHP",
  "SQL",
  "React",
  "Node.js",
  "Express",
  "Laravel",
  "Tailwind CSS",
  "Framer Motion",
  "Unity",
  "Lens Studio",
  "MySQL",
  "MongoDB",
  "Firebase",
  "Docker",
  "AWS",
  "Google Cloud",
  "Git",
  "Figma",
  "OpenXR",
  "ESP32",
  "REST APIs",
  "UI/UX",
  "AR/VR",
];

const certifications = [
  {
    name: "Ethical Hacker",
    issuer: "Cisco",
    period: "Nov 2026",
  },
  {
    name: "Google Cloud Skill Badges",
    issuer: "Terraform, load balancing, networking, app dev environments",
    period: "Apr 2026",
  },
  {
    name: "AWS Academy Graduate",
    issuer: "Cloud developing, cloud security, data engineering, generative AI",
    period: "Mar 2026",
  },
  {
    name: "Unity Essentials",
    issuer: "Unity Technologies",
    period: "Mar 2025",
  },
  {
    name: "Snapchat Lenses Workshop",
    issuer: "Aaruush, SRM",
    period: "Sep 2023",
  },
  {
    name: "Software Engineering Virtual Experience",
    issuer: "Goldman Sachs",
    period: "Jun 2023",
  },
];

function SectionHeading({ index, label, title }) {
  return (
    <div className="about-page-heading">
      <span className="eyebrow">{index} / {label}</span>
      <h2 className="serif">{title}</h2>
    </div>
  );
}

export default function About() {
  useDocumentTitle(pages.about.title, pages.about.description);

  return (
    <main className="about-page">
      <section className="about-page-hero">
        <div className="container">
          <span className="section-label">A little more context</span>

          <h1 className="about-page-title serif">
            Not just one
            <br />
            <span>kind of builder.</span>
          </h1>

          <div className="about-page-intro">
            <p>
              I'm Dhruv, a computer science student interested in how
              technology becomes something people can actually use.
              I enjoy moving between engineering, product thinking,
              design and experiments that don't fit neatly into one box.
              Alongside that, I've spent around four years making AR lenses
              in Lens Studio.
            </p>
            <span className="eyebrow">CHENNAI, INDIA</span>
          </div>
        </div>
      </section>

      <section className="about-page-section">
        <div className="container">
          <SectionHeading
            index="01"
            label="Education"
            title="Where I'm learning."
          />

          <div className="about-timeline">
            {education.map((item) => (
              <article className="about-timeline-row" key={item.institution}>
                <div>
                  <h3>{item.institution}</h3>
                  <p>{item.qualification}</p>
                  {item.detail && (
                    <p className="about-timeline-detail">{item.detail}</p>
                  )}
                </div>
                <span className="about-period">{item.period}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-page-section alternate">
        <div className="container">
          <SectionHeading
            index="02"
            label="Professional experience"
            title="Work in practice."
          />

          <div className="about-experience-list">
            {experience.map((item) => (
              <article className="about-experience-row" key={item.organization}>
                <div className="about-experience-top">
                  <h3>{item.organization}</h3>
                  <span className="about-period">{item.period}</span>
                </div>
                <p className="about-role">{item.role}</p>
                <p className="about-detail">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-page-section">
        <div className="container">
          <SectionHeading
            index="03"
            label="Leadership"
            title="Working with people."
          />

          <div className="about-timeline">
            {leadership.map((item) => (
              <article className="about-timeline-row" key={item.organization}>
                <div>
                  <h3>{item.organization}</h3>
                  <p>{item.role}</p>
                  {item.detail && (
                    <p className="about-timeline-detail">{item.detail}</p>
                  )}
                </div>
                <span className="about-period">{item.period}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-page-section alternate">
        <div className="container skills-layout">
          <div>
            <SectionHeading
              index="04"
              label="Toolkit"
              title="Things I work with."
            />
            <p className="about-detail skills-description">
              A practical mix of software engineering, product development
              and creative technology. The tools change; the curiosity stays.
            </p>
          </div>

          <div className="skill-list">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="about-page-section">
        <div className="container">
          <SectionHeading
            index="05"
            label="Certifications"
            title="Along the way."
          />

          <div className="about-timeline">
            {certifications.map((item) => (
              <article className="about-timeline-row" key={item.name}>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.issuer}</p>
                </div>
                <span className="about-period">{item.period}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-page-resume">
        <div className="container resume-row">
          <div>
            <span className="section-label">Want the concise version?</span>
            <h2 className="serif">The full résumé.</h2>
          </div>

          <a
            className="arrow-link"
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            View résumé <ArrowDownToLine size={15} />
          </a>
        </div>
      </section>
    </main>
  );
}
