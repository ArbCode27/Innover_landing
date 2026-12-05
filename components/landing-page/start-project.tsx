"use client";

import ContactFormButton from "./contact-form-button";

export default function StartProject() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-16">
      <div className="max-w-xl text-center">
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-zinc-900 dark:text-white">
          Hablemos por{" "}
          <span className="brand-gradient-text">WhatsApp</span>
        </h2>
        <p className="mt-4 text-base md:text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed">
          Por ahora nuestro único canal de contacto es WhatsApp. Escríbenos y te
          respondemos con la información que necesites.
        </p>
        <div className="mt-8 flex justify-center">
          <ContactFormButton className="btn-accent">
            Contactar por WhatsApp
          </ContactFormButton>
        </div>
        <p className="mt-4 text-sm text-zinc-400">+58 412-5301637</p>
      </div>
    </div>
  );
}
