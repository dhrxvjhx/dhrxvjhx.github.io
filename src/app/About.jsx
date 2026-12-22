
import { ArrowDownToLine, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import { pages } from "../data/pages.js";
import { site } from "../data/site.js";

const experience = [
  {
    organization: "Kotak 811",
    role: "Product Manager Intern",
    period: "Jan 2026 – Mar 2026",
    description:
      "Drafted product requirements and user stories for digital banking features in the Kotak 811 mobile app, coordinated delivery across design, engineering and QA, and tested builds against their requirements before release.",
  },
  {
    organization: "Cygnet",
    role: "Digital Transformation Intern",
    period: "Jun 2025 – Oct 2025",
    description:
      "Built JPoxyMFG, a manufacturing management system for JPoxy Polymers (Laravel, React, TypeScript, MySQL) that replaced paper records, spreadsheets and a Teams app. Designed its production, batch allocation, dispatch and invoicing modules with JWT authentication and role-based access, containerised it with Docker, and shipped features for MERN-stack enterprise apps.",
  },
  {
    organization: "CodSoft",
    role: "Web Development Intern",
    period: "Jan 2024 – Feb 2024",
    description:
      "Completed three front-end tasks: a personal portfolio, a responsive landing page built with Tailwind CSS, and a calculator app.",
  },
];

const leadership = [
  {
    organization: "Aaruush, SRM",
    role: "Joint Secretary",
    period: "Apr 2026 – Present",
    detail:
      "Part of the 48-member organising core of SRM's national techno-management fest. As Outreach Organiser, expanded its reach to 304 colleges and international institutions.",
  },
  {
    organization: "SRMMUN Society",
    role: "President",
    period: "May 2025 – Apr 2026",
    detail:
      "Led a 150-member organising committee to host a Model UN conference of 400+ attendees, after previously heading Operations.",
  },
  {
    organization: "ACM SIGCHI, SRM",
    role: "Webmaster",
    period: "Oct 2024 – Mar 2026",
  },
  {
    organization: "Newton School Coding Club, SRM",
    role: "Associate Director",
    period: "Jun 2025 – Dec 2025",
  },
  {
    organization: "IEEE Computer Society, SRMIST",
    role: "Head of Operations",
    period: "Sep 2024 – Jun 2025",
  },
  {
    organization: "SRM Hackathon",
    role: "Sponsorship Member",
    period: "Oct 2024 – Jul 2025",
  },
];

const education = [
  {
    institution: "SRM Institute of Science and Technology",
    qualification: "B.Tech, Computer Science and Engineering",
    period: "Aug 2023 – Present",
  },
  {
    institution: "IIT Madras",
    qualification: "B.S., Data Science and Applications",
    period: "Jan 2024 – Present",
  },
  {
    institution: "Delhi Public School, Ahmedabad",
    qualification: "High School",
    period: "Apr 2021 – May 2023",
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
    name: "Oracle Cloud Infrastructure Certified Foundations Associate",
    issuer: "Oracle",
    period: "Dec 2026",
  },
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
    name: "Snapchat Opinion Leader Workshop",
    issuer: "Aaruush, SRM",
    period: "Sep 2023",
  },
  {
    name: "Software Engineering Virtual Experience",
    issuer: "Goldman Sachs, via Forage",
    period: "Aug 2024",
  },
];

function SectionHeading({ title }) {
  return (
    <div className="about-page-heading">
      <h2>{title}</h2>
    </div>
  );
}

export default function About() {
  useDocumentTitle(pages.about.title, pages.about.description);

  return (
    <main className="about-page">
      <section className="about-page-hero">
        <div className="container">
          <h1 className="about-page-title">About</h1>

          <div className="about-page-intro">
            <p>
              I'm Dhruv. I study computer science at SRM and data science
              through IIT Madras. This is the longer version of my résumé:
              where I've worked, the student groups I've helped run, the
              tools I use and my certifications.
            </p>
            <span className="eyebrow">Chennai, India</span>
          </div>
        </div>
      </section>

      <section className="about-page-section">
        <div className="container">
          <SectionHeading
            title="Education"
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
            title="Work experience"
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
            title="Leadership"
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
              title="Skills"
            />
            <p className="about-detail skills-description">
              Languages, frameworks and tools I've used in the projects and
              internships on this site.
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
            title="Certifications"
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

          <Link className="arrow-link about-certs-link" to="/certifications">
            All certificates and badges <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section className="about-page-resume">
        <div className="container resume-row">
          <div>
            <h2>Résumé</h2>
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
