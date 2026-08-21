"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data";
import ProjectModal from "./ProjectModal";

const filters = ["All", "Completed", "Upcoming"] as const;
type Filter = (typeof filters)[number];

export default function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<Project | null>(null);

  const visible = projects.filter((p) => {
    if (filter === "All") return true;
    if (filter === "Completed") return p.status === "Completed";
    if (filter === "Upcoming") return p.status === "Upcoming";
    return true;
  });

  return (
    <section id="projects" className="relative bg-[#FDFBF7] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#C9A96A]">
            Our Portfolio
          </p>
          <h2 className="text-display mt-3 text-4xl font-semibold text-[#2C1E13] sm:text-5xl">
            Partnered • Invested • Affiliated Projects
          </h2>
          <p className="mt-5 max-w-2xl mx-auto text-base leading-relaxed text-[#5C4033]">
            From <span className="font-semibold text-[#2C1E13]">G+18, 550-flat Diamond Empire</span>{" "}
            to completed towers across Kharghar, Ulwe &amp; Panvel — a unified portfolio of
            delivered, upcoming and partnered developments totalling{" "}
            <span className="font-semibold text-[#2C1E13]">12 Lac+ sq. ft.</span> across 16 towers
            and 3,000+ homes.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                filter === f
                  ? "bg-[#2C1E13] text-[#FDFBF7]"
                  : "glass text-[#4A2E2E] hover:bg-[#F9F5EF]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <motion.button
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
              onClick={() => setActive(p)}
              className="group glass relative overflow-hidden rounded-3xl text-left transition-all hover:-translate-y-1.5 hover:shadow-2xl"
            >
              <div className="relative h-52 w-full overflow-hidden">
                <img
                  src={p.coverImage}
                  alt={p.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C1E13]/70 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-[#C9A96A] px-3 py-1 text-xs font-semibold text-[#2C1E13]">
                  {p.status}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-1.5 text-xs text-[#8B7355]">
                  <MapPin className="h-3.5 w-3.5" /> {p.location}
                </div>
                <h3 className="text-display mt-2 text-2xl font-semibold text-[#2C1E13]">
                  {p.title}
                </h3>
                <p className="mt-1 text-sm text-[#8B7355]">{p.subtitle}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="rounded-full bg-[#F9F5EF] px-3 py-1.5 text-xs font-medium text-[#4A2E2E]">
                    {p.typologyShort}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-semibold text-[#C9A96A]">
                    View Details <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
    </section>
  );
}
