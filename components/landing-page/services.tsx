"use client";

import { motion } from "framer-motion";
import {
  CloudCog,
  Cpu,
  Layers3,
  ShieldCheck,
  Smartphone,
  Workflow,
} from "lucide-react";

const products = [
  {
    id: 1,
    title: "App Innover",
    description:
      "App Android para clientes: reportes, estado del contrato, pagos de mensualidad y gestión del servicio de internet.",
    icon: Smartphone,
  },
  {
    id: 2,
    title: "Software a medida",
    description:
      "Aplicaciones web y móviles diseñadas alrededor de tu operación, no plantillas genéricas.",
    icon: Cpu,
  },
  {
    id: 3,
    title: "Integraciones & APIs",
    description:
      "Conectamos tu stack: ERP, CRM, pagos, logística y herramientas internas en un solo flujo.",
    icon: Workflow,
  },
  {
    id: 4,
    title: "Automatización inteligente",
    description:
      "Flujos que eliminan trabajo manual, sincronizan datos y aceleran decisiones con reglas e IA.",
    icon: Layers3,
  },
  {
    id: 5,
    title: "Cloud & infraestructura",
    description:
      "Despliegue seguro, monitoreo y arquitectura escalable para que tu producto no se quede corto.",
    icon: CloudCog,
  },
  {
    id: 6,
    title: "Seguridad & compliance",
    description:
      "Controles de acceso, cifrado y buenas prácticas para proteger datos de clientes y del negocio.",
    icon: ShieldCheck,
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

export default function Services() {
  return (
    <section id="productos" className="section-shell">
      <div className="max-w-2xl mb-12 md:mb-16">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm font-semibold uppercase tracking-[0.18em] brand-gradient-text mb-3"
        >
          Productos
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="text-3xl md:text-4xl lg:text-5xl font-semibold text-zinc-900 dark:text-white leading-tight"
        >
          Tecnología que vende,{" "}
          <span className="text-zinc-400 dark:text-zinc-500">opera y escala</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.12 }}
          className="mt-4 text-zinc-500 dark:text-zinc-400 text-base md:text-lg leading-relaxed"
        >
          En Innover construimos y comercializamos software: desde productos
          digitales propios hasta soluciones a la medida de tu empresa.
        </motion.p>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        id="soluciones"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
      >
        {products.map((product) => (
          <motion.article
            key={product.id}
            variants={item}
            whileHover={{ y: -4 }}
            className="group relative rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/50 p-6 md:p-7 transition-shadow hover:shadow-[0_20px_50px_-28px_rgba(77,44,255,0.35)]"
          >
            <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl brand-gradient-bg text-white shadow-lg shadow-indigo-500/20">
              <product.icon className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2 tracking-tight">
              {product.title}
            </h3>
            <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              {product.description}
            </p>
            <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#4d2cff]/5 via-transparent to-[#00d7d7]/5" />
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
