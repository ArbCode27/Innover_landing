"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import ContactFormButton from "./contact-form-button";
import HeroShowcase from "./hero-showcase";

const headlineWords = ["Software", "que", "impulsa.", "Tecnología", "que", "escala."];

export default function Hero() {
  return (
    <section id="hero" className="relative pt-6 pb-16 md:pt-10 md:pb-24">
      <div className="mx-auto max-w-4xl text-center px-1">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200/80 dark:border-zinc-700/70 bg-white/70 dark:bg-zinc-900/60 px-3.5 py-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 backdrop-blur-sm"
        >
          <span className="inline-flex items-center gap-1 text-amber-500">
            <Star className="h-3.5 w-3.5 fill-current" />
            <span className="font-semibold text-zinc-800 dark:text-zinc-100">Innover</span>
          </span>
          <span className="h-3 w-px bg-zinc-300 dark:bg-zinc-600" />
          <span>Productos de software y tecnología</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mb-4 text-sm font-semibold tracking-[0.2em] uppercase brand-gradient-text"
        >
          Innover
        </motion.p>

        <h1 className="text-[2.35rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-semibold leading-[1.08] text-zinc-900 dark:text-white">
          {headlineWords.map((word, index) => (
            <motion.span
              key={`${word}-${index}`}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.12 + index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`inline-block mr-[0.28em] last:mr-0 ${
                word === "impulsa." || word === "escala."
                  ? "text-zinc-400 dark:text-zinc-500"
                  : ""
              }`}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.55 }}
          className="mx-auto mt-6 max-w-xl text-base md:text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed"
        >
          Plataformas, apps y soluciones digitales listas para conectar tu
          operación, automatizar procesos y hacer crecer tu negocio.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.68 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a href="#app" className="btn-primary">
            Descargar App Innover
          </a>
          <ContactFormButton className="btn-ghost">
            Explorar productos
          </ContactFormButton>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mt-14 md:mt-16"
      >
        <HeroShowcase />
      </motion.div>
    </section>
  );
}
