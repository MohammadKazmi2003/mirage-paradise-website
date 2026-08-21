"use client";

import { Phone, MessageCircle, Mail } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#2C1E13] text-[#D9C5B0]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/assets/logo/mirage-paradise-logo.png"
                alt="Mirage Paradise logo"
                className="h-11 w-11 rounded-xl object-contain"
                width={44}
                height={44}
              />
              <div>
                <div className="text-display text-xl font-semibold text-[#FDFBF7]">
                  Mirage Paradise
                </div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-[#C9A96A]">
                  Builders &amp; Developers
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#B8A99A]">
              Building visions &amp; crafting paradise across Mumbai &amp; Navi Mumbai through
              partnered, invested &amp; affiliated developments.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-[#C9A96A]">
              Explore
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                ["About", "#about"],
                ["Projects", "#projects"],
                ["Affiliated", "#affiliated"],
                ["Investors", "#investors"],
                ["Gallery", "#gallery"],
                ["Growth", "#growth"],
              ].map(([l, h]) => (
                <li key={h}>
                  <a href={h} className="transition-colors hover:text-[#FDFBF7]">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-[#C9A96A]">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#C9A96A]" /> +91 95949 35445
              </li>
              <li>
                <a
                  href="https://wa.me/919594935445"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-[#FDFBF7]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C9A96A]" /> WhatsApp: 919594935445
                </a>
              </li>
              <li>
                <a
                  href="mailto:99hectors@gmail.com"
                  className="flex items-center gap-2 transition-colors hover:text-[#FDFBF7]"
                >
                  <Mail className="h-4 w-4 text-[#C9A96A]" /> 99hectors@gmail.com
                </a>
              </li>
              <li className="text-[#B8A99A]">Navi Mumbai – 410210</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-[#8B7355]">
          © {year} Mirage Paradise Builders &amp; Developers. All rights reserved. | Content
          extracted from company profile &amp; project brochures. RERA &amp; CIDCO references
          indicative.
        </div>
      </div>
    </footer>
  );
}
