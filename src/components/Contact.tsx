"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle, Mail, MapPin, Send } from "lucide-react";
import { company, projects } from "@/data";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    project: "General Enquiry",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const update = (k: keyof typeof form, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const buildMsg = () =>
    encodeURIComponent(
      `Hello Mirage Paradise,\nName: ${form.name || "-"}\nPhone: ${form.phone || "-"}\nProject: ${form.project}\nMessage: ${form.message || "-"}`
    );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    window.open(
      `https://wa.me/${company.contact.whatsapp}?text=${buildMsg()}`,
      "_blank",
      "noopener"
    );
  };

  return (
    <section id="contact" className="relative bg-[#F9F5EF] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Left contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#C9A96A]">Get In Touch</p>
            <h2 className="text-display mt-3 text-4xl font-semibold text-[#2C1E13] sm:text-5xl">
              Let&apos;s Build Together
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#5C4033]">
              Enquire about availability, partnerships, investments or site visits. We respond
              quickly on WhatsApp and email.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href="tel:+919594935445"
                className="glass flex items-center gap-4 rounded-2xl p-5 transition-all hover:-translate-y-0.5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2C1E13] text-[#C9A96A]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm text-[#8B7355]">Call</div>
                  <div className="font-semibold text-[#2C1E13]">+91 95949 35445</div>
                </div>
              </a>
              <a
                href="https://wa.me/919594935445"
                target="_blank"
                rel="noopener noreferrer"
                className="glass flex items-center gap-4 rounded-2xl p-5 transition-all hover:-translate-y-0.5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#25D366] text-white">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm text-[#8B7355]">WhatsApp</div>
                  <div className="font-semibold text-[#2C1E13]">919594935445</div>
                </div>
              </a>
              <a
                href="mailto:99hectors@gmail.com"
                className="glass flex items-center gap-4 rounded-2xl p-5 transition-all hover:-translate-y-0.5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2C1E13] text-[#C9A96A]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm text-[#8B7355]">Email</div>
                  <div className="font-semibold text-[#2C1E13]">99hectors@gmail.com</div>
                </div>
              </a>
              <div className="glass flex items-center gap-4 rounded-2xl p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#8B7355] text-white">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm text-[#8B7355]">Office</div>
                  <div className="font-semibold text-[#2C1E13]">{company.contact.locationBase}</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            onSubmit={onSubmit}
            className="glass-strong rounded-3xl p-7 sm:p-8"
          >
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center gap-4 py-10 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white">
                  <MessageCircle className="h-7 w-7" />
                </div>
                <h3 className="text-display text-2xl font-semibold text-[#2C1E13]">
                  Opening WhatsApp…
                </h3>
                <p className="text-sm text-[#8B7355]">
                  Your enquiry is being prepared. You can also email us at{" "}
                  <a href="mailto:99hectors@gmail.com" className="font-semibold text-[#8B7355] underline">
                    99hectors@gmail.com
                  </a>
                  .
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium uppercase tracking-wide text-[#8B7355]">
                    Full Name
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#BDA78A]/40 bg-white px-4 py-3 text-sm text-[#2C1E13] outline-none focus:border-[#C9A96A]"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-wide text-[#8B7355]">
                    Phone
                  </label>
                  <input
                    required
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#BDA78A]/40 bg-white px-4 py-3 text-sm text-[#2C1E13] outline-none focus:border-[#C9A96A]"
                    placeholder="+91 …"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-wide text-[#8B7355]">
                    Project Interest
                  </label>
                  <select
                    value={form.project}
                    onChange={(e) => update("project", e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#BDA78A]/40 bg-white px-4 py-3 text-sm text-[#2C1E13] outline-none focus:border-[#C9A96A]"
                  >
                    <option>General Enquiry</option>
                    {projects.map((p) => (
                      <option key={p.id}>{p.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-wide text-[#8B7355]">
                    Message
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    rows={3}
                    className="mt-1.5 w-full rounded-xl border border-[#BDA78A]/40 bg-white px-4 py-3 text-sm text-[#2C1E13] outline-none focus:border-[#C9A96A]"
                    placeholder="Tell us what you're looking for…"
                  />
                </div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2C1E13] px-6 py-3.5 text-sm font-semibold text-[#FDFBF7] transition-colors hover:bg-[#4A2E2E]"
                >
                  <Send className="h-4 w-4" /> Send Enquiry via WhatsApp
                </button>
                <p className="text-center text-xs text-[#8B7355]">
                  Or email directly to{" "}
                  <a href="mailto:99hectors@gmail.com" className="font-semibold underline">
                    99hectors@gmail.com
                  </a>
                </p>
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
