"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { projects } from "@/data";

export default function Gallery() {
  const [active, setActive] = useState<string | null>(null);

  const allImages = Array.from(
    new Set(projects.flatMap((p) => p.images))
  ).filter((src) => !src.includes("pdf_thumbs"));

  return (
    <section id="gallery" className="relative bg-[#FDFBF7] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#C9A96A]">Visual Proof</p>
          <h2 className="text-display mt-3 text-4xl font-semibold text-[#2C1E13] sm:text-5xl">
            Gallery &amp; Project Imagery
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5C4033]">
            Renders, site progress and delivered towers from across our partnered, invested &amp;
            affiliated portfolio.
          </p>
        </motion.div>

        <div className="mt-12 columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
          {allImages.map((src, i) => (
            <motion.button
              key={src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
              onClick={() => setActive(src)}
              className="group relative block w-full overflow-hidden rounded-2xl"
            >
              <img
                src={src}
                alt="Mirage Paradise project imagery"
                loading="lazy"
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-[#2C1E13]/0 transition-colors duration-300 group-hover:bg-[#2C1E13]/20" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#2C1E13]/90 p-4 backdrop-blur-sm"
          >
            <button
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white"
              onClick={() => setActive(null)}
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
            <img
              src={active}
              alt=""
              className="max-h-[88vh] max-w-full rounded-2xl object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
