"use client";

import type React from "react";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import ThemeToggle from "./theme-toggle";
import ContactFormButton from "./contact-form-button";

const navLinks = [
  { href: "#productos", label: "Productos" },
  { href: "#app", label: "App Innover" },
  { href: "#soluciones", label: "Soluciones" },
  { href: "#faq", label: "Recursos" },
  { href: "#contacto", label: "Empresa" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    router.push("/");
  };

  const logoSrc =
    mounted && resolvedTheme === "dark" ? "/innoverdark.webp" : "/innover.png";

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/75 dark:bg-zinc-950/75 backdrop-blur-xl border-b border-zinc-200/60 dark:border-zinc-800/60 shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="container py-4">
          <div className="grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center gap-4">
            <Link
              href="/"
              className="flex items-center"
              onClick={handleLogoClick}
              aria-label="Innover — inicio"
            >
              {mounted ? (
                <Image
                  src={logoSrc || "/placeholder.svg"}
                  alt="Innover"
                  width={180}
                  height={48}
                  className="h-10 w-auto"
                  priority
                />
              ) : (
                <div className="h-10 w-[160px]" />
              )}
            </Link>

            <nav className="hidden md:flex items-center justify-center" aria-label="Principal">
              <ul className="flex items-center gap-1 rounded-full border border-zinc-200/70 dark:border-zinc-800/80 bg-white/60 dark:bg-zinc-900/50 px-2 py-1.5 backdrop-blur-sm">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="px-3.5 py-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors rounded-full"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center justify-end gap-2 sm:gap-3">
              <ThemeToggle />
              <a
                href="mailto:Innover.ca@gmail.com"
                className="hidden sm:inline-flex btn-ghost"
              >
                Contacto
              </a>
              <div className="hidden sm:block">
                <ContactFormButton className="btn-primary text-sm px-5 py-2.5">
                  Empezar ahora
                </ContactFormButton>
              </div>
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                aria-label="Abrir menú"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 z-50 h-full w-[85%] max-w-sm bg-white dark:bg-zinc-950 border-l border-zinc-200 dark:border-zinc-800 p-6 md:hidden"
              aria-label="Menú móvil"
            >
              <div className="flex items-center justify-between mb-10">
                <span className="font-semibold tracking-tight text-lg">Menú</span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  aria-label="Cerrar menú"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ul className="space-y-2">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block rounded-xl px-4 py-3 text-base font-medium text-zinc-800 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-8 space-y-3">
                <ContactFormButton className="btn-primary w-full">
                  Empezar ahora
                </ContactFormButton>
                <a
                  href="mailto:Innover.ca@gmail.com"
                  className="btn-ghost w-full justify-center"
                >
                  Escribir a Innover
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
