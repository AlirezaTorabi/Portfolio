"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "motion/react";

interface LogoTarget {
  offsetX: number;
  offsetY: number;
  width: number;
  height: number;
}

export default function LogoIntro() {
  const [target, setTarget] = useState<LogoTarget | null>(null);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setIsDone(true);
        return;
      }

      const logo = document.querySelector<HTMLElement>("[data-site-logo-target]");
      const overlay = document.querySelector<HTMLElement>(".logo-intro-overlay");
      if (!logo || !overlay) {
        setIsDone(true);
        return;
      }

      const bounds = logo.getBoundingClientRect();
      const overlayBounds = overlay.getBoundingClientRect();
      const centerX = overlayBounds.left + overlayBounds.width / 2;
      const centerY = overlayBounds.top + overlayBounds.height / 2;
      document.documentElement.classList.add("logo-intro-running");
      setTarget({
        offsetX: bounds.left + bounds.width / 2 - centerX,
        offsetY: bounds.top + bounds.height / 2 - centerY,
        width: bounds.width,
        height: bounds.height,
      });
    });

    return () => {
      window.cancelAnimationFrame(frame);
      document.documentElement.classList.remove("logo-intro-running");
    };
  }, []);

  if (isDone) return null;

  return (
    <div
      aria-hidden="true"
      className="logo-intro-overlay pointer-events-none fixed inset-0 z-[120] flex items-center justify-center"
    >
      <motion.div
        className="absolute inset-0 bg-background"
        initial={{ opacity: 1 }}
        animate={{ opacity: target ? 0 : 1 }}
        transition={{
          delay: target ? 0.35 : 0,
          duration: target ? 0.65 : 0,
          ease: "linear",
        }}
      />
      <motion.span
        className="relative z-10 block shrink-0 overflow-hidden"
        initial={{
          x: 0,
          y: 0,
          width: 72,
          height: 72,
        }}
        animate={
          target
            ? {
                x: target.offsetX,
                y: target.offsetY,
                width: target.width,
                height: target.height,
              }
            : { x: 0, y: 0, width: 72, height: 72 }
        }
        transition={
          target
            ? { delay: 0.35, duration: 0.65, ease: [0.22, 1, 0.36, 1] }
            : { duration: 0 }
        }
        onAnimationComplete={() => {
          if (!target) return;
          document.documentElement.classList.remove("logo-intro-running");
          setIsDone(true);
        }}
      >
        <Image
          src="/Logo/Monochrome%20Stencil%20Portrait.png"
          alt=""
          fill
          sizes="72px"
          loading="eager"
          className="object-contain dark:hidden"
        />
        <Image
          src="/Logo/Inverted%20Stencil%20Portrait%20Avatar.png"
          alt=""
          fill
          sizes="72px"
          loading="eager"
          className="hidden object-contain dark:block"
        />
      </motion.span>
    </div>
  );
}
