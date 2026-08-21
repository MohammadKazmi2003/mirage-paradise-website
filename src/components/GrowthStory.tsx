"use client";

import { motion } from "framer-motion";
import { Train, Hospital, Briefcase, Building } from "lucide-react";
import { growthStory } from "@/data";

const icons = [Train, Hospital, Briefcase, Building];

export default function GrowthStory() {
  return (
    <section id="growth" className="relative overflow-hidden bg-[#2C1E13] py-20 sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(201,169,106,0.18),transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#C9A96A]">
            Why Navi Mumbai
          </p>
          <h2 className="text-display mt-3 text-4xl font-semibold text-[#FDFBF7] sm:text-5xl">
            Riding the Region&apos;s Growth Wave
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#D9C5B0]">
            CIDCO&apos;s planned nodal development makes Navi Mumbai one of India&apos;s most
            strategic real-estate markets — the backbone of every Mirage Paradise opportunity.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {growthStory.map((g, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
                className="glass-dark flex gap-5 rounded-3xl p-7"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl overflow-hidden bg-[#C9A96A]/15 text-[#C9A96A]">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-display text-2xl font-semibold text-[#FDFBF7]">
                    {g.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#D9C5B0]">{g.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            ["575 ha", "CBD Belapur area"],
            ["60,000+", "Jobs created"],
            ["100,000", "Daily market visitors"],
            ["JNPT / SEZ", "Port-led growth"],
          ].map(([v, l]) => (
            <div key={l} className="glass-dark rounded-2xl p-5 text-center">
              <div className="text-display text-2xl font-semibold text-[#C9A96A]">{v}</div>
              <div className="mt-1 text-xs text-[#D9C5B0]">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
