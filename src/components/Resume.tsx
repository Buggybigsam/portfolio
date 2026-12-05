"use client";

import { useEffect, useRef, useState } from "react";

const SKILLS = [
  { name: "Full Stack Development", value: 94 },
  { name: "Frontend / UI & UX", value: 92 },
  { name: "Python & Facial Recognition", value: 90 },
  { name: "JavaScript / TypeScript", value: 90 },
  { name: "Mobile App Development", value: 86 },
  { name: "MySQL & SQL Server", value: 88 },
  { name: "Mobile Money API Integration", value: 87 },
  { name: "Git / GitHub & Networking", value: 85 },
  { name: "Graphic Design", value: 86 },
  { name: "AI-Assisted Engineering", value: 95 },
];

export default function Resume() {
  const [animated, setAnimated] = useState(false);
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAnimated(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="resume" className="panel">
      <div className="section__header">
        <p className="section__eyebrow">Resume</p>
        <h2 className="section__title">Craft backed by precision.</h2>
      </div>

      {/* Education & Experience */}
      <div className="resume__grid">
        <div>
          <h3 className="resume__heading">Professional Profile</h3>
          <p className="text-secondary leading-relaxed">
            Sam Ebenezer Akwasi Afrimu — Entry Level IT Professional and dependable, detail-focused
            developer who enjoys learning new things and taking initiative. Whether building
            something from scratch, supporting a team, or teaching others, I bring patience,
            curiosity, and a strong sense of responsibility—caring about doing things properly
            rather than quickly.
          </p>
          <ul className="resume__meta mt-3">
            <li>
              <strong>Location:</strong> Accra, Ghana
            </li>
            <li>
              <strong>Email:</strong>{" "}
              <a href="mailto:sameben0123@gmail.com">sameben0123@gmail.com</a>
            </li>
            <li>
              <strong>Phone:</strong>{" "}
              <a href="tel:0244203222">0244 203 222</a>
            </li>
            <li>
              <strong>LinkedIn:</strong>{" "}
              <a
                href="https://www.linkedin.com/in/sam-ebenezer-6115b540b"
                target="_blank"
                rel="noopener noreferrer"
              >
                sam-ebenezer-6115b540b
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="resume__heading">Experience &amp; Education</h3>
          <ul className="about__timeline">
            <li>
              <span className="about__timeline-year">Oct 2026 – Present</span>
              <div className="about__timeline-role">
                National Service Personnel · BBOXX Ghana
              </div>
              <p className="resume__note">
                Support and maintain systems, and handle data.
              </p>
            </li>
            <li>
              <span className="about__timeline-year">Feb 2025 – Apr 2025</span>
              <div className="about__timeline-role">
                Intern, Compliance Department · Ghana Revenue Authority
              </div>
              <p className="resume__note">
                Supported the Compliance Department with data recording and compliance-related tasks.
              </p>
            </li>
            <li>
              <span className="about__timeline-year">Nov 2022 – Feb 2025</span>
              <div className="about__timeline-role">
                Teacher · Rose of Sharon School
              </div>
              <p className="resume__note">
                Provided classroom instruction and supported students&apos; learning and development.
              </p>
            </li>
            <li>
              <span className="about__timeline-year">Jan 2023 – Sep 2026</span>
              <div className="about__timeline-role">
                BSc Information Technology · Ghana Communication Technology University
              </div>
              <p className="resume__note">
                Coursework: Management Information Systems, System Administration. Certifications: Anthropic Claude Code 101, Claude Code in Action, Claude Platform 101, Intro to Claude Cowork.
              </p>
            </li>
          </ul>
        </div>
      </div>

      <div className="text-center mb-8">
        <h3 className="resume__heading text-center">Skills</h3>
      </div>

      <div className="skills__list" id="skills-list" ref={skillsRef}>
        {SKILLS.map((skill) => (
          <article className="skill" key={skill.name}>
            <div className="skill__header">
              <span className="skill__name">{skill.name}</span>
              <span className="skill__value">{skill.value}%</span>
            </div>
            <div
              className="skill__bar"
              role="progressbar"
              aria-valuenow={skill.value}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <span
                className="skill__bar-fill"
                style={{ width: animated ? `${skill.value}%` : "0%" }}
              ></span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
