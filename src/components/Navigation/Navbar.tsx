"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import GooeyNav from "@/components/Navigation/GooeyNav";
import LanguageSwitcher from "@/components/Navigation/LanguageSwitcher";
import MobileNavigationSidebar from "@/components/Navigation/MobileNavigationSidebar";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { translations, type Locale } from "@/lib/translations";

const items = [
  {
    label: "HOME",
    href: "#top",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v12h14V9M9 21v-7h6v7" />
      </svg>
    ),
  },
  {
    label: "WORK",
    href: "#work",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
      </svg>
    ),
  },
  {
    label: "ABOUT",
    href: "#about",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </svg>
    ),
  },
  {
    label: "CONTACT",
    href: "#contact",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    ),
  },
];

const SECTION_IDS = ["top", "work", "about", "contact"];
// Every section uses `scroll-mt-20` (80px). The activation line sits just
// below that so a section still counts as active after an anchor scroll
// settles, even if the browser rounds the final position by a fraction.
const NAV_OFFSET = 84;

// How long the clicked item is protected from the scroll spy while the
// browser smooth-scrolls to its section. `scrollend` clears it sooner.
const NAV_INTENT_TIMEOUT = 2000;

interface NavigationIntent {
  index: number;
  expiresAt: number;
}

export default function Navbar({ locale = "en" }: { locale?: Locale }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [themeState, setThemeState] = useState<"light" | "dark">(() =>
    typeof document !== "undefined" && document.documentElement.classList.contains("dark") ? "dark" : "light",
  );

  useEffect(() => {
    const root = document.documentElement;
    const updateThemeState = () => {
      setThemeState(root.classList.contains("dark") ? "dark" : "light");
    };

    updateThemeState();
    const observer = new MutationObserver(updateThemeState);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });

    return () => observer.disconnect();
  }, []);

  const navTheme = themeState;
  const copy = translations[locale];
  const localizedItems = items.map((item, index) => ({
    ...item,
    label: [
      copy.navigation.home,
      copy.navigation.work,
      copy.navigation.about,
      copy.navigation.contact,
    ][index],
  }));
  const intentRef = useRef<NavigationIntent | null>(null);
  const intentTimeoutRef = useRef<number | null>(null);
  const scheduleRef = useRef<() => void>(() => {});

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "fa" ? "rtl" : "ltr";
  }, [locale]);

  const handleNavigate = useCallback((index: number) => {
    // Highlight the clicked link immediately. The intent below keeps the
    // scroll spy from pulling the indicator back to the previous section
    // while the browser is still animating towards the new one.
    intentRef.current = {
      index,
      expiresAt: performance.now() + NAV_INTENT_TIMEOUT,
    };
    setActiveIndex(index);

    if (intentTimeoutRef.current !== null) {
      window.clearTimeout(intentTimeoutRef.current);
    }
    intentTimeoutRef.current = window.setTimeout(() => {
      intentTimeoutRef.current = null;
      if (!intentRef.current) return;
      intentRef.current = null;
      scheduleRef.current();
    }, NAV_INTENT_TIMEOUT);
  }, []);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;

      const intent = intentRef.current;
      if (intent) {
        if (performance.now() < intent.expiresAt) return;
        intentRef.current = null;
      }

      let next = 0;

      SECTION_IDS.forEach((id, index) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= NAV_OFFSET) {
          next = index;
        }
      });

      setActiveIndex((current) => (current === next ? current : next));
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    scheduleRef.current = schedule;

    // Manual scrolling or the end of the smooth scroll releases the intent so
    // the scroll spy becomes the authority on the active item again.
    const releaseIntent = () => {
      if (!intentRef.current) return;
      intentRef.current = null;
      if (intentTimeoutRef.current !== null) {
        window.clearTimeout(intentTimeoutRef.current);
        intentTimeoutRef.current = null;
      }
      schedule();
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("scrollend", releaseIntent);
    window.addEventListener("wheel", releaseIntent, { passive: true });
    window.addEventListener("touchmove", releaseIntent, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scrollend", releaseIntent);
      window.removeEventListener("wheel", releaseIntent);
      window.removeEventListener("touchmove", releaseIntent);
      if (frame) window.cancelAnimationFrame(frame);
      if (intentTimeoutRef.current !== null) {
        window.clearTimeout(intentTimeoutRef.current);
        intentTimeoutRef.current = null;
      }
      scheduleRef.current = () => {};
    };
  }, []);

  return (
    <header
      className="pointer-events-none fixed inset-x-0 top-3 z-[90] isolate px-3 md:z-50 md:px-4 lg:px-5"
    >
        <div className="relative mx-auto flex h-[68px] max-w-[1480px] items-center justify-between gap-4 px-3 md:px-4 lg:px-5">
        <Link
          href={locale === "fa" ? "/fa" : "/"}
          aria-label={copy.navigation.home}
          onClick={(event) => {
            const homePath = locale === "fa" ? "/fa" : "/";
            if (window.location.pathname !== homePath) return;

            // Already on the homepage: clear any lingering hash (e.g. #top) and
            // scroll to the top without adding a hash to the URL.
            event.preventDefault();
            if (window.location.hash) {
              window.history.replaceState(null, "", "/");
            }
            if (window.scrollY > 0) {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="pointer-events-auto -m-1.5 flex shrink-0 items-center p-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span data-site-logo-target className="relative block h-7 w-7 shrink-0 md:h-8 md:w-8">
            {/* Show different logo based on theme (dark/light) */}
            <Image
              src="/Logo/Monochrome Stencil Portrait.png"
              alt="Alireza Torabi Logo Light"
              fill
              sizes="36px"
              loading="eager"
              className="object-contain block dark:hidden"
            />
            <Image
              src="/Logo/Inverted Stencil Portrait Avatar.png"
              alt="Alireza Torabi Logo Dark"
              fill
              sizes="36px"
              loading="eager"
              className="object-contain hidden dark:block"
            />
          </span>
        </Link>

        <div className="pointer-events-auto absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-border/70 bg-card/90 px-1.5 py-1 shadow-[var(--shadow-soft)] backdrop-blur-xl md:block">
          <GooeyNav
            items={localizedItems}
            activeIndex={activeIndex}
            onChange={handleNavigate}
            label={copy.navigation.primary}
            theme={navTheme}
            locale={locale}
            color="#2563eb"
            activeTextColor="#f5f8ff"
            size="sm"
            frame={false}
            particleCount={15}
            spread={56}
            animationTime={200}
            timeVariance={300}
            gooeyness={0.5}
            wobble={0.5}
            hoverEffect
            colors={["#2563eb", "#1d4ed8", "#93c5fd"]}
            className="shrink-0 [&_ul]:flex-nowrap"
          />
        </div>
        <div className="pointer-events-auto flex items-center gap-2">
          <div className="hidden items-center gap-2 md:flex">
            <ThemeSwitcher locale={locale} />
            <LanguageSwitcher locale={locale} />
          </div>
          <MobileNavigationSidebar
            items={localizedItems}
            activeIndex={activeIndex}
            locale={locale}
            onNavigate={handleNavigate}
          />
        </div>
      </div>
    </header>
  );
}
