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
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0,black_6px)]"
    >
      <LightRays
        followMouse={false}
        raysOrigin="top-center"
        raysColor={isDark ? "#60a5fa" : "#3b82f6"}
        intensity={0.75}
        opacity={isDark ? 0.44 : 0.52}
        fadeDistance={isDark ? 1.4 : 1.8}
        rayLength={3}
        lightSpread={0.56}
        raySharpness={0.5}
        lightMode={!isDark}
        className="h-full w-full"
      />
    </div>
  );
}
