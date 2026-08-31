"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { waLink } from "@/data/site";

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          href={waLink("Hi CS Promoters! I'm interested in your projects in Hosur. Please share details.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#22c064] text-white shadow-[0_10px_35px_-8px_rgba(34,192,100,0.6)] transition-transform hover:scale-105"
        >
          <span className="absolute inset-0 rounded-full bg-[#22c064] animate-pulse-ring" aria-hidden />
          <MessageCircle size={24} className="relative" />
          <span className="pointer-events-none absolute right-full mr-4 hidden whitespace-nowrap rounded-lg border border-[#d5e0ec] bg-ink px-4 py-2 text-xs font-medium text-cream opacity-0 shadow-xl transition-all duration-300 group-hover:opacity-100 md:block">
            Chat with our team
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
