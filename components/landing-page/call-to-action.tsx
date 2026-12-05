"use client";

import { motion } from "framer-motion";
import ContactFormButton from "./contact-form-button";

export default function CallToAction() {
  return (
    <section id="contacto" className="pb-20 md:pb-28">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[32px] border border-zinc-200/70 dark:border-zinc-800 bg-zinc-950 text-white"
      >
        <div className="absolute inset-0">
          <div className="absolute -top-24 left-1/4 h-64 w-64 rounded-full bg-[#4d2cff]/40 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#00d7d7]/25 blur-3xl" />
          <div className="absolute top-1/2 left-0 h-48 w-48 -translate-y-1/2 rounded-full bg-[#2e7bff]/30 blur-3xl" />
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage: "url('/noise-texture.png')",
              backgroundSize: "180px",
              mixBlendMode: "overlay",
            }}
          />
        </div>

        <div className="relative z-10 px-8 py-14 md:px-14 md:py-20 lg:px-20 text-center md:text-left">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-semibold uppercase tracking-[0.18em] text-[#00d7d7] mb-4"
            >
              Hablemos
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight"
            >
              ¿Listo para lanzar tu próximo producto digital?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.12 }}
              className="mt-5 text-zinc-300 text-base md:text-lg leading-relaxed max-w-xl"
            >
              Cuéntanos qué quieres construir. Diseñamos, desarrollamos y
              entregamos software que tu equipo puede usar — y tu negocio puede
              escalar.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-3"
            >
              <ContactFormButton className="btn-accent">
                Escribir a Innover
              </ContactFormButton>
              <a
                href="mailto:Innover.ca@gmail.com"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium text-white/80 hover:text-white border border-white/15 hover:border-white/30 transition-colors"
              >
                Innover.ca@gmail.com
              </a>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
