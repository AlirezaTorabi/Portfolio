"use client";

import { Button } from "@/components/ui/button";

import { useEffect, useRef, useState } from "react";
import type { GooeyNavItem } from "@/components/Navigation/GooeyNav";
import LanguageSwitcher from "@/components/Navigation/LanguageSwitcher";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { translations, type Locale } from "@/lib/translations";

interface MobileNavigationSidebarProps {
  items: GooeyNavItem[];
  activeIndex: number;
  locale: Locale;
  onNavigate: (index: number) => void;
}

export default function MobileNavigationSidebar({
  items,
  activeIndex,
  locale,
  onNavigate,
}: MobileNavigationSidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isRtl = locale === "fa";
  const copy = translations[locale];
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  function closeMenu() {
    setIsOpen(false);
    menuButtonRef.current?.focus();
  }

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !sidebarRef.current) return;

      const focusable = [
        menuButtonRef.current,
        ...Array.from(
          sidebarRef.current.querySelectorAll<HTMLElement>("a[href], button"),
        ),
      ].filter((element): element is HTMLElement => Boolean(element));

      if (focusable.length < 2) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    menuButtonRef.current?.focus();
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const desktop = window.matchMedia("(min-width: 768px)");
    const syncScrollLock = () => {
      if (desktop.matches) {
        setIsOpen(false);
      }
    };

    syncScrollLock();
    desktop.addEventListener("change", syncScrollLock);
    return () => {
      desktop.removeEventListener("change", syncScrollLock);
    };
  }, [isOpen]);

  return (
    <>
      <div className="relative md:hidden">
        <Button
          ref={menuButtonRef}
          type="button"
          variant="ghost"
          size="icon-lg"
          aria-label={isOpen ? copy.navigation.close : copy.navigation.open}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation-sidebar"
          onClick={() => (isOpen ? closeMenu() : setIsOpen(true))}
          className="pointer-events-auto z-[80] size-11 shrink-0 text-foreground transition-colors duration-200 hover:bg-muted hover:text-foreground focus-visible:ring-accent"
        >
          <span className="relative h-5 w-5" aria-hidden="true">
            <span className={`absolute left-0 top-1/2 h-px w-full bg-current transition-[rotate,translate] duration-200 ${isOpen ? "rotate-45" : "-translate-y-[6px]"}`} />
            <span className={`absolute left-0 top-1/2 h-px w-full bg-current transition-opacity duration-150 ${isOpen ? "opacity-0" : "opacity-100"}`} />
            <span className={`absolute left-0 top-1/2 h-px w-full bg-current transition-[rotate,translate] duration-200 ${isOpen ? "-rotate-45" : "translate-y-[6px]"}`} />
          </span>
        </Button>

      </div>

      <div
        aria-hidden="true"
        onClick={closeMenu}
        className={`fixed inset-0 z-[60] cursor-default bg-black/20 backdrop-blur-[1px] transition-opacity duration-200 ease-out md:hidden ${isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}
      />

      <aside
        ref={sidebarRef}
        id="mobile-navigation-sidebar"
        dir={isRtl ? "rtl" : "ltr"}
        aria-label={copy.navigation.mobile}
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`pointer-events-auto fixed inset-y-0 z-[70] flex w-[min(20rem,88vw)] flex-col border-border bg-background/95 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-20 shadow-[var(--shadow-soft)] backdrop-blur-2xl transition-transform duration-300 ease-out motion-reduce:transition-none md:hidden ${isRtl ? "left-0 border-e" : "right-0 border-s"} ${isOpen ? "translate-x-0" : isRtl ? "-translate-x-full" : "translate-x-full"}`}
      >
        <nav aria-label={copy.navigation.mobile}>
          <ul className="space-y-2">
            {items.map((item, index) => (
              <li key={`${item.href ?? item.label ?? "mobile-item"}-${index}`}>
                <a
                  href={item.href ?? "#top"}
                  aria-label={item.ariaLabel ?? item.label}
                  aria-current={index === activeIndex ? "location" : undefined}
                  onClick={() => {
                    onNavigate(index);
                    closeMenu();
                  }}
                  className={`flex min-h-12 items-center gap-3 rounded-xl px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${index === activeIndex ? "bg-[#2563eb] text-white" : "text-foreground/75 hover:bg-muted hover:text-foreground"}`}
                >
                  <span className="inline-flex size-5 shrink-0 items-center justify-center [&_svg]:size-5">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto flex items-center justify-center gap-2 border-t border-border/70 pt-4">
          <ThemeSwitcher locale={locale} />
          <LanguageSwitcher locale={locale} onNavigate={closeMenu} />
        </div>
      </aside>
    </>
  );
}