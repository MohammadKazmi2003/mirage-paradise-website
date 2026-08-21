"use client";

import { motion } from "framer-motion";
import { X, MapPin, Phone, MessageCircle, Mail, Download, Lock } from "lucide-react";
import { useEffect, useState } from "react";
import type { Project } from "@/data";
import { company } from "@/data";

function formatINR(n: number) {
  return "₹" + (n / 1e7).toFixed(0).replace(/\B(?=(\d{2})+(?!\d))(?=\d)/g, ",") + " Cr";
}

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const [unlocked, setUnlocked] = useState(!project.gated);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const waMsg = encodeURIComponent(
    `Hi Mirage Paradise, I'd like full details (cost sheet, floor plans, availability) for *${project.title}*.`
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-[#2C1E13]/70 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="relative my-8 w-full max-w-5xl overflow-hidden rounded-3xl bg-[#FDFBF7] shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-[#2C1E13] shadow-md backdrop-blur transition-colors hover:bg-white"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Gallery */}
        <div className="relative h-64 w-full bg-[#2C1E13] sm:h-80">
          <img
            src={project.images[activeImg]}
            alt={project.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2C1E13]/80 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C9A96A] px-3 py-1 text-xs font-semibold text-[#2C1E13]">
              {project.status}
            </span>
            <h3 className="text-display mt-2 text-3xl font-semibold text-[#FDFBF7]">{project.title}</h3>
            <p className="text-sm text-[#EFE6D6]">{project.subtitle}</p>
          </div>
        </div>

        <div className="grid gap-6 p-6 sm:grid-cols-5 sm:p-8">
          {/* Main */}
          <div className="sm:col-span-3">
            <div className="flex items-center gap-2 text-sm text-[#8B7355]">
              <MapPin className="h-4 w-4" /> {project.location}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#5C4033]">{project.description}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.highlights.map((h) => (
                <span
                  key={h}
                  className="rounded-full border border-[#BDA78A]/40 bg-[#F9F5EF] px-3 py-1.5 text-xs font-medium text-[#4A2E2E]"
                >
                  {h}
                </span>
              ))}
            </div>

            {/* Specs */}
            <div className="mt-6 rounded-2xl bg-[#F9F5EF] p-5">
              <h4 className="text-sm font-semibold uppercase tracking-wide text-[#C9A96A]">Project Specifications</h4>
              <dl className="mt-3 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                {project.specs &&
                  Object.entries(project.specs).map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-3 border-b border-[#BDA78A]/20 pb-2">
                    <dt className="capitalize text-[#8B7355]">{k.replace(/([A-Z])/g, " $1")}</dt>
                    <dd className="text-right font-medium text-[#2C1E13]">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Thumbnails */}
            {project.images.length > 1 && (
              <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
                {project.images.slice(0, 8).map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                      activeImg === i ? "border-[#C9A96A]" : "border-transparent opacity-70"
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Side: gated info */}
          <div className="sm:col-span-2">
            {project.gated ? (
              <div className="relative overflow-hidden rounded-2xl border border-[#BDA78A]/30 bg-[#F9F5EF] p-5">
                <div className={`${unlocked ? "" : "pointer-events-none select-none blur-sm"}`}>
                  {project.financials && (
                    <>
                      <h4 className="text-sm font-semibold uppercase tracking-wide text-[#C9A96A]">
                        Investor Snapshot
                      </h4>
                      <div className="mt-3 space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-[#8B7355]">Project Cost</span>
                          <span className="font-semibold text-[#2C1E13]">{formatINR(project.financials.cost)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#8B7355]">Sale Realization</span>
                          <span className="font-semibold text-[#2C1E13]">{formatINR(project.financials.sale)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#8B7355]">Profitability</span>
                          <span className="font-semibold text-[#2C1E13]">{formatINR(project.financials.profit)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#8B7355]">ROI</span>
                          <span className="font-semibold text-[#C9A96A]">{project.financials.roi}</span>
                        </div>
                      </div>
                    </>
                  )}
                  <div className="mt-4 flex flex-col gap-2">
                    {project.brochure && (
                      <a
                        href={project.brochure}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 rounded-xl border border-[#BDA78A]/40 px-3 py-2.5 text-xs font-medium text-[#4A2E2E] hover:bg-white"
                      >
                        <Download className="h-4 w-4" /> Download Brochure
                      </a>
                    )}
                    {project.costSheet && (
                      <a
                        href={project.costSheet}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 rounded-xl border border-[#BDA78A]/40 px-3 py-2.5 text-xs font-medium text-[#4A2E2E] hover:bg-white"
                      >
                        <Download className="h-4 w-4" /> Cost Sheet &amp; Potential
                      </a>
                    )}
                  </div>
                </div>

                {!unlocked && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#F9F5EF]/85 p-5 text-center">
                    <Lock className="h-7 w-7 text-[#C9A96A]" />
                    <p className="text-sm font-semibold text-[#2C1E13]">
                      Detailed financials &amp; brochures
                    </p>
                    <p className="text-xs text-[#8B7355]">Enquire to unlock full project dossier</p>
                    <div className="flex w-full flex-col gap-2">
                      <a
                        href={`https://wa.me/${company.contact.whatsapp}?text=${waMsg}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setUnlocked(true)}
                        className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white"
                      >
                        <MessageCircle className="h-4 w-4" /> Unlock via WhatsApp
                      </a>
                      <a
                        href={`mailto:${company.contact.email}?subject=${encodeURIComponent("Enquiry: " + project.title)}&body=${waMsg}`}
                        onClick={() => setUnlocked(true)}
                        className="flex items-center justify-center gap-2 rounded-xl bg-[#2C1E13] px-4 py-2.5 text-sm font-semibold text-[#FDFBF7]"
                      >
                        <Mail className="h-4 w-4" /> Unlock via Email
                      </a>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-2xl border border-[#BDA78A]/30 bg-[#F9F5EF] p-5">
                <h4 className="text-sm font-semibold uppercase tracking-wide text-[#C9A96A]">
                  Partner Network
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[#5C4033]">
                  Delivered through our integrated affiliated &amp; invested partner network across
                  Navi Mumbai, with dedicated client support and collaborations across PMC &amp;
                  government bodies.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  {project.brochure && (
                    <a
                      href={project.brochure}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-xl border border-[#BDA78A]/40 px-3 py-2.5 text-xs font-medium text-[#4A2E2E] hover:bg-white"
                    >
                      <Download className="h-4 w-4" /> Download Brochure
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Direct enquiry */}
            <div className="mt-4 rounded-2xl bg-[#2C1E13] p-5 text-[#FDFBF7]">
              <h4 className="text-sm font-semibold text-[#D4AF37]">Interested in this project?</h4>
              <p className="mt-2 text-xs text-[#C9B79A]">
                Speak with our team for availability, pricing &amp; site visits.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <a
                  href={`https://wa.me/${company.contact.whatsapp}?text=${waMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
                <a
                  href="tel:+919594935445"
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/30 px-4 py-2.5 text-sm font-semibold text-[#FDFBF7]"
                >
                  <Phone className="h-4 w-4" /> Call 9594935445
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
