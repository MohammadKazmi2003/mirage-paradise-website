"use client";

import { motion } from "framer-motion";
import { Network, Users, Building, BadgeCheck } from "lucide-react";

const items = [
  { icon: Network, value: "75+", label: "Projects" },
  { icon: Users, value: "3,000+", label: "Homes Delivered" },
  { icon: Building, value: "16", label: "Towers in Portfolio" },
  { icon: BadgeCheck, value: "8", label: "Growth Corridors" },
];

export default function AffiliatedBand() {
  return (
    <section id="affiliated" className="relative bg-[#2C1E13] py-16 sm:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(201,169,106,0.22),transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#C9A96A]">
            Partnered • Invested • Affiliated
          </p>
          <h2 className="text-display mt-3 text-3xl font-semibold text-[#FDFBF7] sm:text-4xl">
            One Network. Every Corridor.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#D9C5B0]">
            Our strength spans a unified ecosystem of delivered, upcoming and partnered developments
            across Mumbai &amp; Navi Mumbai — collaborating with leading developers, PMCs and
            government bodies to unlock the region&apos;s highest-potential opportunities.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {items.map((it, i) => (
            <motion.div
              key={it.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-dark rounded-2xl p-6 text-center"
            >
              <it.icon className="mx-auto h-7 w-7 text-[#C9A96A]" />
              <div className="text-display mt-3 text-3xl font-semibold text-[#FDFBF7]">
                {it.value}
              </div>
              <div className="mt-1 text-xs text-[#D9C5B0]">{it.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
