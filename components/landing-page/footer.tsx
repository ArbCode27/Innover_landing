"use client";

import { motion } from "framer-motion";
import BrandLogo from "./brand-logo";
import ContactFormButton from "./contact-form-button";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 dark:border-zinc-800">
      <div className="container py-10 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-start gap-6 sm:gap-8"
        >
          <BrandLogo variant="icon" size={56} />

          <div className="flex-1 space-y-1.5">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white tracking-tight">
              Conexiones Innover, c.a
            </h3>
            <p className="text-sm text-zinc-500">Rif: J 50316437-9</p>
            <div className="pt-3">
              <ContactFormButton className="btn-primary text-sm px-5 py-2.5">
                WhatsApp
              </ContactFormButton>
            </div>
            <p className="pt-3 text-sm text-zinc-600 dark:text-zinc-400 max-w-lg leading-relaxed">
              Tu socio tecnológico en software, innovación y productos digitales
              sin límites.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-zinc-200/80 dark:border-zinc-800 pt-6">
          <p className="text-xs text-zinc-400">
            © {new Date().getFullYear()} Innover. Todos los derechos reservados.
          </p>
          <p className="text-xs text-zinc-400">
            Software · Tecnología · Productos digitales
          </p>
        </div>
      </div>
    </footer>
  );
}
