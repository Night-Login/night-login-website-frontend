"use client";

import { useState } from "react";
import Link from "next/link";
import ProjectCard from "@/modules/home/components/ProjectCard";
import { projects } from "@/modules/home/data/projects";
import GeometricPattern from "@/components/Elements/GeometricPattern";

const FILTER_TABS = [
  { id: "ALL", label: "Semua Karya" },
  { id: "WEBSITE", label: "Web & Apps" },
  { id: "DATA ANALYSIS", label: "Data & AI" },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>("ALL");

  const filteredProjects =
    activeFilter === "ALL"
      ? projects.slice(0, 6)
      : projects.filter((project) => project.tag === activeFilter);

  return (
    <section className="relative w-full overflow-x-clip bg-neutral-1 py-20 sm:py-24">
      <GeometricPattern className="absolute bottom-0 right-0 hidden md:block opacity-90" />
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
        {/* Header Editorial */}
        <div
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          data-aos="fade-up">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <span className="rounded-full bg-red px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                02 — PORTFOLIO
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                SELECTED WORKS
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-dark-2 sm:text-4xl lg:text-[42px] leading-[1.15]">
              Karya &amp; Solusi Digital{" "}
              <span className="text-red">Terpilih.</span>
            </h2>
          </div>

          <Link
            href="/projects"
            className="group inline-flex w-fit items-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-dark-2 shadow-2xs transition hover:border-red hover:bg-red hover:text-white">
            <span>Lihat Semua Portfolio</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1">
              &rarr;
            </span>
          </Link>
        </div>

        {/* Filter Pills */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2.5"
          data-aos="fade-up"
          data-aos-delay="100">
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-dark-2 text-white shadow-xs"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-dark-2 hover:text-dark-2"
                }`}>
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Grid Kartu Proyek (Semua Kartu Setara Tinggi) */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <div
              key={project.title}
              data-aos="fade-up"
              data-aos-delay={(index % 3) * 100}
              className="h-full">
              <ProjectCard
                image={project.image}
                title={project.title}
                description={project.description}
                tag={project.tag}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
