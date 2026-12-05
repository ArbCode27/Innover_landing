"use client";

import type React from "react";

const WHATSAPP_URL =
  "https://wa.me/584125301637?text=" +
  encodeURIComponent("Hola Innover, quiero más información.");

interface ContactFormButtonProps {
  className?: string;
  children?: React.ReactNode;
}

export default function ContactFormButton({
  className = "",
  children,
}: ContactFormButtonProps) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className || "btn-primary"}
      aria-label="Contactar por WhatsApp"
    >
      {children || "WhatsApp"}
    </a>
  );
}

export { WHATSAPP_URL };
