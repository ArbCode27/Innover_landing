"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

type BrandLogoProps = {
  variant?: "icon" | "wordmark";
  size?: number;
  className?: string;
  priority?: boolean;
};

const BrandLogo = ({
  variant = "icon",
  size = 40,
  className = "",
  priority = false,
}: BrandLogoProps) => {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (variant === "wordmark") {
    const wordmarkSrc =
      mounted && resolvedTheme === "dark"
        ? "/innoverdark.webp"
        : "/innover.png";

    if (!mounted) {
      return (
        <div
          className={`bg-transparent ${className}`}
          style={{ height: size, width: Math.round(size * 3.5) }}
          aria-hidden
        />
      );
    }

    return (
      <Image
        src={wordmarkSrc}
        alt="Innover"
        width={746}
        height={334}
        priority={priority}
        className={`object-contain object-left ${className}`}
        style={{ height: size, width: "auto" }}
      />
    );
  }

  // Source asset is 300x518 (portrait). Keep a square app-icon frame and
  // fit the mark without stretching its intrinsic aspect ratio.
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-black shadow-lg shadow-indigo-500/20 ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src="/innoveriso.webp"
        alt="Innover"
        width={300}
        height={518}
        priority={priority}
        className="object-contain"
        style={{
          height: Math.round(size * 0.86),
          width: "auto",
          maxWidth: "86%",
        }}
      />
    </span>
  );
};

export default BrandLogo;
