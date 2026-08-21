"use client";

import { motion } from "framer-motion";
import { Eye, Target, Handshake, Sparkles, Globe, ShieldCheck } from "lucide-react";
import { company } from "@/data";

const beliefs = [
  { icon: Globe, title: "Global Perspective, Local Expertise", text: "We think and act globally while delivering with deep local knowledge." },
  { icon: ShieldCheck, title: "Honored Commitments", text: "Every commitment is honored with the highest regard, from concept to commissioning." },
  { icon: Sparkles, title: "Art Meets Science", text: "Construction is a blend of art and science, designed to enhance human life." },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#F9F5EF] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left: heading + about + beliefs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#C9A96A]">Who We Are</p>
            <h2 className="text-display mt-3 text-4xl font-semibold leading-tight text-[#2C1E13] sm:text-5xl">
              A Trusted Name in
              <br />
              Mumbai &amp; Navi Mumbai
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5C4033]">
              {company.about}
            </p>

            <div className="mt-10 space-y-4">
              {beliefs.map((b) => (
                <div key={b.title} className="glass flex items-start gap-4 rounded-2xl p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C9A96A]/15 text-[#8B7355]">
                    <b.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#2C1E13]">{b.title}</div>
                    <div className="text-sm text-[#8B7355]">{b.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Vision / Mission / Objective cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            <div className="glass-strong rounded-3xl p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2C1E13] text-[#C9A96A]">
                  <Eye className="h-5 w-5" />
                </span>
                <h3 className="text-display text-2xl font-semibold text-[#2C1E13]">Vision</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#5C4033]">{company.vision}</p>
            </div>

            <div className="glass-strong rounded-3xl p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2C1E13] text-[#C9A96A]">
                  <Target className="h-5 w-5" />
                </span>
                <h3 className="text-display text-2xl font-semibold text-[#2C1E13]">Mission</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#5C4033]">{company.mission}</p>
            </div>

            <div className="glass-strong rounded-3xl p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2C1E13] text-[#C9A96A]">
                  <Handshake className="h-5 w-5" />
                </span>
                <h3 className="text-display text-2xl font-semibold text-[#2C1E13]">Objective</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#5C4033]">{company.objective}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
