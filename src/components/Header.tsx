"use client";

import { useEffect, useState } from "react";
import { Menu, X, Phone, MessageCircle, Mail } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Affiliated", href: "#affiliated" },
  { label: "Investors", href: "#investors" },
  { label: "Gallery", href: "#gallery" },
  { label: "Growth", href: "#growth" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={`glass-strong flex items-center justify-between rounded-2xl px-4 py-3 sm:px-6 ${
            scrolled ? "shadow-lg" : ""
          }`}
        >
          <a href="#top" className="flex items-center gap-3">
            <img
              src="/assets/logo/mirage-paradise-logo.png"
              alt="Mirage Paradise Builders & Developers logo"
              className="h-10 w-10 rounded-xl object-contain"
              width={40}
              height={40}
            />
            <div className="leading-tight">
              <div className="text-display text-lg font-semibold text-[#2C1E13] sm:text-xl">
                Mirage Paradise
              </div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-[#8B7355] sm:text-[11px]">
                Builders &amp; Developers
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative text-sm font-medium text-[#4A2E2E] transition-colors hover:text-[#C9A96A]"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#C9A96A] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 sm:flex">
            <a
              href="tel:+919594935445"
              className="hidden items-center gap-1.5 rounded-full border border-[#BDA78A]/40 px-3 py-2 text-xs font-medium text-[#4A2E2E] transition-colors hover:bg-[#F9F5EF] md:flex"
            >
              <Phone className="h-3.5 w-3.5" /> 9594935445
            </a>
            <a
              href="https://wa.me/919594935445"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-full bg-[#2C1E13] px-4 py-2 text-xs font-semibold text-[#F9F5EF] shadow-md transition-all hover:bg-[#4A2E2E]"
            >
              <MessageCircle className="h-3.5 w-3.5" /> Enquire
            </a>
          </div>

          <button
            className="rounded-xl p-2 text-[#2C1E13] lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <div className="glass-strong mt-2 rounded-2xl p-4 lg:hidden">
            <nav className="flex flex-col gap-1">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-[#4A2E2E] hover:bg-[#F9F5EF]"
                >
                  {l.label}
                </a>
              ))}
              <div className="mt-2 flex gap-2">
                <a
                  href="tel:+919594935445"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#BDA78A]/40 px-3 py-2.5 text-xs font-medium text-[#4A2E2E]"
                >
                  <Phone className="h-3.5 w-3.5" /> Call
                </a>
                <a
                  href="https://wa.me/919594935445"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#2C1E13] px-3 py-2.5 text-xs font-semibold text-[#F9F5EF]"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                </a>
                <a
                  href="mailto:99hectors@gmail.com"
                  className="flex items-center justify-center rounded-full border border-[#BDA78A]/40 px-3 py-2.5 text-[#4A2E2E]"
                >
                  <Mail className="h-3.5 w-3.5" />
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
