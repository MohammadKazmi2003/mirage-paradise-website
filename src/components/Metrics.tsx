"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Ruler,
  Building2,
  Home,
  Network,
  MapPin,
  TrendingUp,
} from "lucide-react";

const metrics = [
  { icon: Ruler, value: 12, suffix: " Lac+", label: "Sq. Ft. Portfolio", note: "Delivered + in pipeline across Mumbai & Navi Mumbai" },
  { icon: Building2, value: 16, suffix: "", label: "Towers in Portfolio", note: "Across developed & affiliated developments" },
  { icon: Network, value: 75, suffix: "+", label: "Projects", note: "Partnered • Invested • Affiliated" },
  { icon: Home, value: 3000, suffix: "+", label: "Homes Delivered", note: "Through integrated partner network" },
  { icon: MapPin, value: 8, suffix: "", label: "Growth Corridors", note: "Kharghar · Taloja · Ulwe · Panvel · Bhiwandi" },
  { icon: TrendingUp, value: 216, suffix: "%", label: "Project ROI", note: "Diamond Empire investor grade" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const duration = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(value * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export default function Metrics() {
  return (
    <section className="relative bg-[#FDFBF7] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#C9A96A]">Our Scale At A Glance</p>
          <h2 className="text-display mt-3 text-4xl font-semibold text-[#2C1E13] sm:text-5xl">
            A Track Record Worth Building On
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-3">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              className="glass group rounded-3xl p-6 transition-all hover:-translate-y-1 hover:shadow-xl sm:p-8"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2C1E13] text-[#C9A96A]">
                <m.icon className="h-6 w-6" />
              </div>
              <div className="text-display mt-5 text-4xl font-semibold text-[#2C1E13] sm:text-5xl">
                <Counter value={m.value} suffix={m.suffix} />
              </div>
              <div className="mt-2 text-base font-semibold text-[#4A2E2E]">{m.label}</div>
              <div className="mt-1 text-sm text-[#8B7355]">{m.note}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
