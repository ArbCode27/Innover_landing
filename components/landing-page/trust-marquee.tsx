"use client";

import { motion } from "framer-motion";

const items = [
  "App Innover",
  "Gestión de servicio",
  "Reportes",
  "Pagos de mensualidad",
  "Estado de contrato",
  "Plataformas SaaS",
  "Apps a medida",
  "Productos digitales",
];

export default function TrustMarquee() {
  const loop = [...items, ...items];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="border-y border-zinc-200/80 dark:border-zinc-800/80 py-8 overflow-hidden"
      aria-label="Capacidades de Innover"
    >
      <p className="text-center text-xs uppercase tracking-[0.22em] text-zinc-400 mb-5 font-medium">
        Tecnología hecha para crecer
      </p>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-28 z-10 bg-gradient-to-r from-[var(--background)] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-28 z-10 bg-gradient-to-l from-[var(--background)] to-transparent" />
        <div className="marquee-track gap-10 md:gap-14 px-4">
          {loop.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="text-sm md:text-base font-semibold tracking-tight text-zinc-400 dark:text-zinc-500 whitespace-nowrap"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
