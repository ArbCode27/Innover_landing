"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  CreditCard,
  Download,
  FileWarning,
  Smartphone,
  Wifi,
} from "lucide-react";

const features = [
  {
    icon: FileWarning,
    title: "Reportes de servicio",
    description:
      "Abre tickets y da seguimiento a fallas o incidencias desde tu celular.",
  },
  {
    icon: Wifi,
    title: "Estado de tu contrato",
    description:
      "Consulta plan activo, vigencia, cobertura y detalles de tu servicio.",
  },
  {
    icon: CreditCard,
    title: "Pagos de mensualidad",
    description:
      "Paga tu factura de forma rápida y revisa el historial de pagos.",
  },
  {
    icon: Smartphone,
    title: "Y mucho más",
    description:
      "Notificaciones, soporte y gestión de tu cuenta Innover en un solo lugar.",
  },
];

export default function AppDownload() {
  return (
    <section id="app" className="section-shell">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[32px] border border-zinc-200/80 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80"
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -right-16 h-72 w-72 rounded-full bg-[#4d2cff]/15 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-[#00d7d7]/12 blur-3xl" />
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-8 p-8 md:p-12 lg:p-14 items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] brand-gradient-text mb-3">
              App Innover
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-semibold text-zinc-900 dark:text-white leading-tight tracking-tight">
              Gestiona tu servicio de internet{" "}
              <span className="text-zinc-400 dark:text-zinc-500">
                desde el celular
              </span>
            </h2>
            <p className="mt-4 text-base md:text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-xl">
              Descarga la App Innover para reportar incidencias, ver el estado de
              tu contrato, pagar tu mensualidad y controlar tu servicio en
              cualquier momento.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * index, duration: 0.45 }}
                  className="rounded-2xl border border-zinc-200/70 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 p-4"
                >
                  <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl brand-gradient-bg text-white">
                    <feature.icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-white mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
              <motion.a
                href="/downloads/Innover-App.apk"
                download="Innover-App.apk"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="btn-accent inline-flex items-center justify-center gap-2"
                aria-label="Descargar App Innover para Android"
              >
                <Download className="h-4 w-4" />
                Descargar App Innover
              </motion.a>
              <p className="text-xs text-zinc-400 sm:max-w-[220px]">
                Android · APK oficial · ~103 MB
              </p>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full max-w-[320px]"
            >
              <div className="absolute -inset-6 rounded-[40px] brand-gradient-bg opacity-20 blur-2xl" />
              <div className="relative rounded-[36px] border border-zinc-200 dark:border-zinc-700 bg-zinc-950 p-3 shadow-2xl shadow-indigo-500/20">
                <div className="rounded-[28px] overflow-hidden bg-gradient-to-b from-zinc-900 to-zinc-950 border border-zinc-800">
                  <div className="px-5 pt-5 pb-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Image
                        src="/innoveriso.webp"
                        alt="Innover"
                        width={40}
                        height={40}
                        className="h-10 w-10 rounded-xl"
                      />
                      <div>
                        <p className="text-sm font-semibold text-white">
                          App Innover
                        </p>
                        <p className="text-[11px] text-zinc-400">
                          Gestión de servicio
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-semibold px-2.5 py-1">
                      En línea
                    </span>
                  </div>

                  <div className="px-5 space-y-3 pb-6">
                    {[
                      { label: "Estado del contrato", value: "Activo" },
                      { label: "Mensualidad", value: "Pendiente" },
                      { label: "Último reporte", value: "Resuelto" },
                    ].map((row, index) => (
                      <motion.div
                        key={row.label}
                        initial={{ opacity: 0, x: 12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 + index * 0.1 }}
                        className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 flex items-center justify-between"
                      >
                        <span className="text-xs text-zinc-400">{row.label}</span>
                        <span className="text-xs font-semibold text-white">
                          {row.value}
                        </span>
                      </motion.div>
                    ))}

                    <div className="rounded-2xl brand-gradient-bg p-4 text-white">
                      <p className="text-xs font-medium opacity-90 mb-1">
                        Acción rápida
                      </p>
                      <p className="text-sm font-semibold">
                        Pagar mensualidad · Abrir reporte
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
