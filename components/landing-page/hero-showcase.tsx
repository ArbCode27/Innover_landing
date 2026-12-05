"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Circle, Loader2 } from "lucide-react";

type TabId = "descubrir" | "disenar" | "construir" | "lanzar";

const tabs: { id: TabId; label: string }[] = [
  { id: "descubrir", label: "Descubrir" },
  { id: "disenar", label: "Diseñar" },
  { id: "construir", label: "Construir" },
  { id: "lanzar", label: "Lanzar" },
];

const tabContent: Record<
  TabId,
  {
    title: string;
    progress: number;
    status: string;
    steps: { label: string; state: "done" | "active" | "pending" }[];
    gradient: string;
  }
> = {
  descubrir: {
    title: "Explora tu producto ideal",
    progress: 25,
    status: "Analizando...",
    steps: [
      { label: "Definir objetivos de negocio", state: "done" },
      { label: "Mapear flujos y usuarios", state: "active" },
      { label: "Priorizar módulos clave", state: "pending" },
      { label: "Validar alcance técnico", state: "pending" },
    ],
    gradient:
      "from-[#1a1040] via-[#2e1a6e] to-[#0d3d4a]",
  },
  disenar: {
    title: "Diseña la experiencia",
    progress: 50,
    status: "Prototipando...",
    steps: [
      { label: "Arquitectura de información", state: "done" },
      { label: "UI system y componentes", state: "done" },
      { label: "Flujos interactivos", state: "active" },
      { label: "Validación con stakeholders", state: "pending" },
    ],
    gradient: "from-[#0f2847] via-[#1a3a6e] to-[#0a4a5c]",
  },
  construir: {
    title: "Construye con precisión",
    progress: 75,
    status: "Desarrollando...",
    steps: [
      { label: "Backend y APIs", state: "done" },
      { label: "Frontend y paneles", state: "done" },
      { label: "Integraciones y datos", state: "active" },
      { label: "QA y hardening", state: "pending" },
    ],
    gradient: "from-[#0a2a3d] via-[#123a5c] to-[#0d4a3a]",
  },
  lanzar: {
    title: "Lanza y escala",
    progress: 100,
    status: "En producción",
    steps: [
      { label: "Deploy en la nube", state: "done" },
      { label: "Monitoreo y alertas", state: "done" },
      { label: "Onboarding de usuarios", state: "done" },
      { label: "Iteración continua", state: "active" },
    ],
    gradient: "from-[#0d1f3c] via-[#1a2e5c] to-[#0a3d4a]",
  },
};

const StepIcon = ({ state }: { state: "done" | "active" | "pending" }) => {
  if (state === "done") {
    return (
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white">
        <Check className="h-3 w-3" strokeWidth={3} />
      </span>
    );
  }

  if (state === "active") {
    return (
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-[#4d2cff] to-[#00d7d7] text-white">
        <Loader2 className="h-3 w-3 animate-spin" />
      </span>
    );
  }

  return (
    <span className="flex h-5 w-5 items-center justify-center text-zinc-300">
      <Circle className="h-4 w-4" />
    </span>
  );
};

export default function HeroShowcase() {
  const [activeTab, setActiveTab] = useState<TabId>("descubrir");
  const content = tabContent[activeTab];

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="relative mb-5 flex justify-center">
        <div
          className="inline-flex rounded-full bg-zinc-100/90 dark:bg-zinc-800/80 p-1.5 backdrop-blur-sm border border-zinc-200/80 dark:border-zinc-700/60"
          role="tablist"
          aria-label="Etapas del producto"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-4 sm:px-5 py-2 text-sm font-medium rounded-full transition-colors ${
                  isActive
                    ? "text-zinc-900 dark:text-white"
                    : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="hero-tab-pill"
                    className="absolute inset-0 rounded-full bg-white dark:bg-zinc-700 shadow-sm"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[28px] md:rounded-[32px] border border-zinc-200/70 dark:border-zinc-700/50 shadow-[0_30px_80px_-24px_rgba(15,23,42,0.35)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className={`relative min-h-[340px] md:min-h-[420px] bg-gradient-to-br ${content.gradient} noise-overlay`}
          >
            <div className="absolute inset-0 overflow-hidden">
              <motion.div
                className="absolute -top-24 -left-16 h-72 w-72 rounded-full bg-[#4d2cff]/35 blur-3xl"
                animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#00d7d7]/25 blur-3xl"
                animate={{ x: [0, -25, 0], y: [0, -15, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute top-1/3 right-1/4 h-40 w-40 rounded-full bg-[#2e7bff]/30 blur-2xl"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />

              <div className="absolute inset-0 opacity-30">
                {Array.from({ length: 12 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute bottom-0 w-1 rounded-full bg-white/40"
                    style={{
                      left: `${8 + i * 7.5}%`,
                      height: `${20 + ((i * 17) % 55)}%`,
                    }}
                    animate={{ height: [`${18 + ((i * 13) % 40)}%`, `${30 + ((i * 19) % 50)}%`, `${18 + ((i * 13) % 40)}%`] }}
                    transition={{
                      duration: 3 + (i % 4),
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.08,
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="relative z-10 flex min-h-[340px] md:min-h-[420px] items-center justify-center p-6 md:p-10">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="w-full max-w-sm rounded-2xl bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-white/60 dark:border-zinc-700 shadow-2xl p-5 md:p-6"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h3 className="text-base md:text-lg font-semibold text-zinc-900 dark:text-white tracking-tight">
                    {content.title}
                  </h3>
                  <span className="text-xs font-medium text-zinc-500">
                    {content.progress}%
                  </span>
                </div>

                <div className="mb-5 h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                  <motion.div
                    key={`progress-${activeTab}`}
                    className="h-full rounded-full brand-gradient-bg"
                    initial={{ width: 0 }}
                    animate={{ width: `${content.progress}%` }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                  />
                </div>

                <ul className="space-y-3">
                  {content.steps.map((step, index) => (
                    <motion.li
                      key={step.label}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + index * 0.08 }}
                      className="flex items-center gap-3 text-sm"
                    >
                      <StepIcon state={step.state} />
                      <span
                        className={
                          step.state === "pending"
                            ? "text-zinc-400"
                            : "text-zinc-800 dark:text-zinc-100 font-medium"
                        }
                      >
                        {step.label}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-5 left-5 md:bottom-8 md:left-8 inline-flex items-center gap-2 rounded-full bg-white/95 dark:bg-zinc-900/95 px-3.5 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-200 shadow-lg border border-white/70 dark:border-zinc-700"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00d7d7] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00d7d7]" />
                </span>
                {content.status}
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
