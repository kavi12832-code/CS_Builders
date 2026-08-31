"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { navLinks, site } from "@/data/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const solid = scrolled || open || pathname !== "/";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#e2eaf4] bg-white/95 backdrop-blur-xl shadow-xs transition-all duration-300">
      <div className="container-x flex h-20 items-center justify-between">
        {/* Brand */}
        <Link href="/" className="flex items-center" aria-label="CS Promoters & Builders — Home">
          <Image
            src="/assets/brand/cs-logo-official.jpg"
            alt="CS Promoters & Builders"
            width={330}
            height={174}
            priority
            className="h-12 w-auto rounded-md"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navLinks.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`group relative py-2 text-[14px] tracking-wide transition-colors ${
                  active ? "font-semibold text-blue-600" : "font-medium text-slate-700 hover:text-blue-600"
                }`}
              >
                {l.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-0.5 bg-blue-600 transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${site.phoneRaw}`}
            className="hidden items-center gap-2 rounded-full border border-[#cbd9e9] bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:text-blue-600 md:flex shadow-xs"
          >
            <Phone size={14} className="text-blue-600" />
            {site.phoneDisplay}
          </a>
          <Link href="/contact" className="btn-gold hidden !px-5 !py-2.5 text-xs md:inline-flex shadow-md shadow-blue-500/20">
            Book Site Visit
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#cbd9e9] text-slate-800 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            className="overflow-hidden border-b border-[#e2eaf4] bg-ink/95 backdrop-blur-xl lg:hidden"
            aria-label="Mobile"
          >
            <div className="container-x flex flex-col gap-1 py-6">
              {navLinks.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ x: -16, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    href={l.href}
                    className={`block rounded-lg px-4 py-3 font-display text-xl ${
                      pathname === l.href ? "bg-[#edf3fa] text-gold" : "text-cream/85"
                    }`}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-4 flex gap-3 px-4">
                <a href={`tel:${site.phoneRaw}`} className="btn-outline flex-1 !py-3 text-xs">
                  <Phone size={14} /> Call Now
                </a>
                <Link href="/contact" className="btn-gold flex-1 !py-3 text-xs">
                  Book Site Visit
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
