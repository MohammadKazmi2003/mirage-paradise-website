"use client";

import { motion } from "framer-motion";
import { TrendingUp, Download, PieChart, Building2 } from "lucide-react";
import { projects } from "@/data";

const de = projects.find((p) => p.id === "diamond-empire")!;

function cr(n: number) {
  return (
    "₹" +
    new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n / 1e7) +
    " Cr"
  );
}

export default function InvestorSection() {
  const f = de.financials!;
  const costPct = (f.cost / f.sale) * 100;
  const profitPct = (f.profit / f.sale) * 100;

  return (
    <section id="investors" className="relative overflow-hidden bg-[#F9F5EF] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#C9A96A]">Investor Opportunity</p>
          <h2 className="text-display mt-3 text-4xl font-semibold text-[#2C1E13] sm:text-5xl">
            Diamond Empire — Investor Grade
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#5C4033]">
            A <span className="font-semibold text-[#2C1E13]">G+18, 4-tower</span> development at
            Shelar, Bhiwandi with <span className="font-semibold text-[#2C1E13]">550 flats</span>,
            9 bungalows and 45,000 sq. ft. of commercial space — a 7.29 Lac sq. ft. BUA project with
            a verified cost &amp; profitability sheet.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {/* Donut visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-strong flex flex-col items-center justify-center rounded-3xl p-8 lg:col-span-1"
          >
            <PieChart className="h-7 w-7 text-[#C9A96A]" />
            <div className="relative mt-4 h-52 w-52">
              <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#E7DBC8" strokeWidth="14" />
                <circle
                  cx="50" cy="50" r="42" fill="none" stroke="#8B7355" strokeWidth="14"
                  strokeDasharray={`${costPct} 100`} strokeLinecap="round"
                />
                <circle
                  cx="50" cy="50" r="42" fill="none" stroke="#C9A96A" strokeWidth="14"
                  strokeDasharray={`${profitPct} 100`} strokeDashoffset={`-${costPct}`} strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-display text-3xl font-semibold text-[#2C1E13]">{f.roi}</span>
                <span className="text-xs text-[#8B7355]">Net ROI</span>
              </div>
            </div>
            <div className="mt-5 w-full space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#8B7355]" /> Cost {cr(f.cost)}
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#C9A96A]" /> Profit {cr(f.profit)}
              </div>
            </div>
          </motion.div>

          {/* Figures */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: "Project Cost", value: cr(f.cost), icon: Building2 },
                { label: "Sale Realization", value: cr(f.sale), icon: TrendingUp },
                { label: "Profitability", value: cr(f.profit), icon: PieChart },
              ].map((c) => (
                <div key={c.label} className="glass rounded-2xl p-6">
                  <c.icon className="h-6 w-6 text-[#8B7355]" />
                  <div className="text-display mt-3 text-2xl font-semibold text-[#2C1E13] sm:text-3xl">
                    {c.value}
                  </div>
                  <div className="mt-1 text-xs text-[#8B7355]">{c.label}</div>
                </div>
              ))}
            </div>

            <div className="glass-strong mt-4 rounded-2xl p-6">
              <h4 className="text-sm font-semibold uppercase tracking-wide text-[#C9A96A]">
                Key Project Metrics
              </h4>
              <div className="mt-4 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
                {[
                  ["Plot Area", "1,82,358 sq.ft"],
                  ["FSI", "4.00"],
                  ["BUA", "7,29,434 sq.ft"],
                  ["Flats", "550 (approx)"],
                  ["Bungalows", "9"],
                  ["Commercial", "45,000 sq.ft"],
                  ["Towers", "4"],
                  ["ROI", f.roi],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-xl bg-[#F9F5EF] p-3">
                    <div className="text-xs text-[#8B7355]">{k}</div>
                    <div className="font-semibold text-[#2C1E13]">{v}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={de.brochure}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full bg-[#2C1E13] px-5 py-3 text-sm font-semibold text-[#FDFBF7] transition-colors hover:bg-[#4A2E2E]"
                >
                  <Download className="h-4 w-4" /> Download Brochure
                </a>
                <a
                  href={de.costSheet}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-[#BDA78A]/50 px-5 py-3 text-sm font-semibold text-[#4A2E2E] transition-colors hover:bg-[#F9F5EF]"
                >
                  <Download className="h-4 w-4" /> Full Cost Sheet (₹330 Cr Profit)
                </a>
              </div>
              <p className="mt-4 text-xs text-[#8B7355]">
                Figures extracted from the project&apos;s cost &amp; potential sheet. Enquire for the
                complete dossier and investment terms.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
