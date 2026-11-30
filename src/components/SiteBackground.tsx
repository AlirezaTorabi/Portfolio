"use client";

import { useTheme } from "next-themes";
import LightRays from "@/components/LightRays";

/**
 * Fixed, full-viewport LightRays background shared by every page.
 * The layer is non-interactive and sits below the content wrapper
 * in the root layout, so it never blocks clicks or adds scroll.
 */
export default function SiteBackground() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <LightRays
        followMouse={false}
        raysOrigin="top-center"
        raysColor={isDark ? "#f07b62" : "#d84f37"}
        intensity={isDark ? 1 : 0.85}
        opacity={isDark ? 0.8 : 0.5}
        fadeDistance={isDark ? 1.4 : 1.8}
        rayLength={2.8}
        className="h-full w-full"
      />
    </div>
  );
}
