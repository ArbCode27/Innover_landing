"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    id: 1,
    question: "¿Qué puedo hacer con la App Innover?",
    answer:
      "Con la App Innover gestionas tu servicio de internet: creas reportes de incidencias, consultas el estado de tu contrato, pagas la mensualidad y das seguimiento a tu cuenta desde el celular.",
  },
  {
    id: 2,
    question: "¿Cómo descargo e instalo la App Innover?",
    answer:
      "Descarga el APK oficial desde esta página, ábrelo en tu Android y permite la instalación desde fuentes desconocidas si el sistema lo solicita. Es la app oficial de Innover para clientes.",
  },
  {
    id: 3,
    question: "¿Qué tipo de software vende Innover?",
    answer:
      "Desarrollamos y comercializamos productos digitales: plataformas SaaS, aplicaciones a medida, dashboards, automatizaciones e integraciones para empresas que necesitan tecnología propia.",
  },
  {
    id: 4,
    question: "¿Pueden construir un producto desde cero para mi empresa?",
    answer:
      "Sí. Partimos de tus objetivos de negocio, definimos alcance, diseñamos la experiencia y construimos un producto listo para producción, con soporte para iterar después del lanzamiento.",
  },
  {
    id: 5,
    question: "¿Ofrecen mantenimiento y evolución del producto?",
    answer:
      "Sí. Después del lanzamiento podemos encargarnos de hosting, monitoreo, mejoras continuas, nuevas funcionalidades y soporte técnico para que tu software siga creciendo contigo.",
  },
  {
    id: 6,
    question: "¿Cómo empezamos a trabajar juntos?",
    answer:
      "Escríbenos con tu idea o necesidad. Agendamos una conversación breve, entendemos el problema y te proponemos un camino claro: producto listo, desarrollo a medida o mejora de lo que ya tienes.",
  },
];

export default function Faq() {
  const [openItem, setOpenItem] = useState<number | null>(1);

  const handleToggle = (id: number) => {
    setOpenItem(openItem === id ? null : id);
  };

  return (
    <section id="faq" className="section-shell">
      <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-start">
        <div className="lg:sticky lg:top-28">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-[0.18em] brand-gradient-text mb-3"
          >
            Recursos
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-semibold text-zinc-900 dark:text-white leading-tight"
          >
            Preguntas sobre{" "}
            <span className="text-zinc-400 dark:text-zinc-500">nuestros productos</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="mt-4 text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-md"
          >
            Todo lo esencial para entender cómo Innover diseña, construye y
            lanza software que genera valor real.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[28px] border border-zinc-200/80 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/40 p-2 md:p-3"
        >
          {faqs.map((faq) => {
            const isOpen = openItem === faq.id;
            return (
              <div
                key={faq.id}
                className="border-b border-zinc-200/80 dark:border-zinc-800 last:border-b-0"
              >
                <button
                  onClick={() => handleToggle(faq.id)}
                  className="flex w-full items-center justify-between gap-4 px-4 py-4 md:px-5 text-left"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                >
                  <span className="font-medium text-zinc-900 dark:text-white text-sm md:text-base">
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`shrink-0 rounded-full p-1 ${
                      isOpen
                        ? "text-[#4d2cff] bg-[#4d2cff]/10"
                        : "text-zinc-400"
                    }`}
                  >
                    <ChevronDown className="h-5 w-5" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 md:px-5 pb-5 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
