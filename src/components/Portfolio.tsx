"use client";

import { useState } from "react";
import Image from "next/image";
import { withBasePath } from "@/utils/basePath";

interface ProjectItem {
  id: string;
  title: string;
  desc: string;
  image: string;
  url: string;
  tags: string[];
  fullDesc?: string;
  github?: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "rose-of-sharon",
    title: "Rose of Sharon Kids Montessori",
    desc: "Institutional school website from Crèche to JHS 3 with online admissions and WhatsApp parent support.",
    image: "/images/rose-of-sharon-montessori.jpg",
    url: "https://roseofsharonkidsmontesorri.com/",
    tags: ["Next.js", "Admissions", "Live Site"],
    fullDesc:
      "A welcoming, responsive school platform built for Rose of Sharon Kids Montessori, guiding parents through the Montessori curriculum (Crèche to JHS 3), admissions applications, careers, and direct WhatsApp enquiries.",
    github: "https://github.com/Buggybigsam",
  },
  {
    id: "craftconnect",
    title: "CraftConnect",
    desc: "Smart booking platform for verified local artisans in Ghana with Paystack payments.",
    image: "/images/craftconnect.png",
    url: "https://github.com/Buggybigsam/CraftConnect",
    tags: ["TypeScript", "Next.js", "Tailwind CSS"],
    fullDesc:
      "A full-stack platform built to bridge the gap between skilled local artisans and prospective customers across Ghana. Provides real-time appointment booking, direct messaging, verified portfolio showcases, and secure Paystack payments.",
    github: "https://github.com/Buggybigsam/CraftConnect",
  },
  {
    id: "apartment-booking",
    title: "Apartment Booking Platform",
    desc: "Modern accommodation and property reservation system for apartment owners and guests.",
    image: "/images/apartment-booking.jpg",
    url: "https://github.com/Buggybigsam/Apartment-Booking-Platform",
    tags: ["TypeScript", "React", "REST API"],
    fullDesc:
      "End-to-end residential booking platform allowing apartment owners to list spaces, manage availability calendars, set seasonal pricing, and handle guest reservations seamlessly.",
    github: "https://github.com/Buggybigsam/Apartment-Booking-Platform",
  },
  {
    id: "nova-stitch-studio",
    title: "Nova Stitch Studio",
    desc: "Custom digital studio application for tailoring, fashion ateliers, and bespoke apparel designers.",
    image: "/assets/images/nova-stitch.png",
    url: "https://github.com/Buggybigsam/nova-stitch-studio",
    tags: ["TypeScript", "Next.js", "PostgreSQL"],
    fullDesc:
      "An interactive fashion atelier management system featuring custom garment order tracking, client body measurement logs, digital lookbooks, and high-performance design workflows.",
    github: "https://github.com/Buggybigsam/nova-stitch-studio",
  },
  {
    id: "artisan-management-capstone",
    title: "Smart Booking System for Local Artisans",
    desc: "Capstone project smart booking platform designed for trade artisans in Ghana (ArtisanBook).",
    image: "/images/artisanbook.jpg",
    url: "https://github.com/Buggybigsam/Smart-Booking-System-for-local-Artisans-",
    tags: ["TypeScript", "System Architecture", "SQL"],
    fullDesc:
      "Developed as a comprehensive university capstone project at Ghana Communication Technology University. Solves scheduling collisions, ensures timely milestone delivery, and simplifies service coordination between artisans and households across Ghana.",
    github: "https://github.com/Buggybigsam/Smart-Booking-System-for-local-Artisans-",
  },
  {
    id: "face-attendance",
    title: "FaceTrack Smart Attendance",
    desc: "Computer vision face recognition tracking using OpenCV and deep learning facial embeddings.",
    image: "/images/face-attendance.jpg",
    url: "https://github.com/Buggybigsam",
    tags: ["Python", "OpenCV", "Machine Learning"],
    fullDesc:
      "Biometric automated attendance logging system (FaceTrack) capable of real-time multi-face detection, liveness verification, and instant check-in database exports.",
    github: "https://github.com/Buggybigsam",
  },
  {
    id: "saint-tech-solutions",
    title: "Saint Tech Solutions",
    desc: "Enterprise software, digital infrastructure, and custom web applications by Saint Tech.",
    image: "/images/saint-tech.png",
    url: "https://sainttechsolutions.github.io/",
    tags: ["Architecture", "Next.js", "Cloud"],
    fullDesc:
      "Client solutions and scalable web systems engineered under Saint Tech, delivering reliable microservices, database schemas, and modern user experiences.",
    github: "https://github.com/Buggybigsam",
  },
];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <>
      <section id="portfolio" className="panel projects">
        <div className="section__header">
          <p className="section__eyebrow">Portfolio</p>
          <h2 className="section__title">Signature engagements.</h2>
        </div>
        <div className="projects__list">
          {PROJECTS.map((project) => (
            <article className="project project--image" key={project.id}>
              <a
                className="project__link-block"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title}`}
                onClick={(e) => {
                  // Allow direct click or modal preview if right-clicked or clicked with modifier
                  if (e.altKey || e.metaKey) {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#f1f5f9]">
                  <Image
                    className="project__thumb object-cover"
                    src={withBasePath(project.image)}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="project__overlay">
                  <h3 className="project__title">{project.title}</h3>
                  <p className="project__desc">{project.desc}</p>
                  <ul className="project__tags">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <span className="project__open">
                    View ↗
                  </span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Optional Interactive Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-[#e2e8f0]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#e2e8f0]">
              <h3 className="text-xl font-bold text-[#0f172a]">{selectedProject.title}</h3>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-[#64748b] hover:text-[#0f172a] p-1 text-2xl leading-none"
              >
                &times;
              </button>
            </div>
            <div className="py-4">
              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden mb-4 bg-[#f1f5f9] border border-[#e2e8f0]">
                <Image
                  src={withBasePath(selectedProject.image)}
                  alt={selectedProject.title}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-[#475569] text-sm leading-relaxed mb-4">
                {selectedProject.fullDesc || selectedProject.desc}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.tags.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 bg-[#4D7CFF]/15 text-[#4D7CFF] border border-[#4D7CFF]/30 rounded-full text-xs font-semibold"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex gap-3 justify-end pt-2 border-t border-[#e2e8f0]">
              {selectedProject.github && (
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button--ghost text-xs"
                >
                  <i className="bx bxl-github"></i> Repository
                </a>
              )}
              <a
                href={selectedProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="button button--primary text-xs"
              >
                Launch Project ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
