"use client";

import { useState } from "react";
import AccordionGallery from "@/components/AccordionGallery";
import type { WorkProject } from "@/data/workProjects";
import { formatNumber, translations, type Locale } from "@/lib/translations";

interface ProjectGalleryProps {
  projects: WorkProject[];
  locale?: Locale;
}

function getValidProjectUrl(value?: string): string | undefined {
  const candidate = value?.trim();
  if (!candidate || /\s/.test(candidate)) return undefined;

  try {
    const url = new URL(candidate);
    return url.protocol === "https:" || url.protocol === "http:"
      ? candidate
      : undefined;
  } catch {
    return candidate.startsWith("/") && !candidate.startsWith("//")
      ? candidate
      : undefined;
  }
}

export default function ProjectGallery({
  projects,
  locale = "en",
}: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects[activeIndex] ?? projects[0];

  if (!activeProject) return null;

  const activeUrl = getValidProjectUrl(activeProject.url);
  const opensInNewTab = activeUrl ? /^https?:\/\//i.test(activeUrl) : false;
  const activeNumber = formatNumber(activeIndex + 1, locale, 2);
  const totalNumber = formatNumber(projects.length, locale, 2);

  return (
    <div
      className={`mx-auto max-w-6xl px-6 sm:px-8 lg:px-10 ${locale === "fa" ? "text-right" : "text-left"}`}
      dir={locale === "fa" ? "rtl" : "ltr"}
    >
      <div
        role="region"
        aria-label={translations[locale].work.galleryLabel}
        className="overflow-hidden rounded-xl focus-within:outline-none focus-within:ring-2 focus-within:ring-accent/70"
      >
        <AccordionGallery
          items={projects.map((project) => ({
            image: project.previewImagePath ?? "",
            label: project.title,
            link: getValidProjectUrl(project.url),
            alt: project.previewImagePath
              ? project.previewImageAlt ?? project.title
              : "",
          }))}
          defaultIndex={0}
          accentColor="var(--accent)"
          overlayColor="#101310"
          textColor="#ffffff"
          height={440}
          gap={12}
          radius={12}
          expandRatio={0.48}
          tilt={5}
          trigger="hover"
          grayscale
          onActiveChange={setActiveIndex}
          className="max-w-none"
        />
      </div>

      <div className="mt-6 grid gap-5 border-t border-foreground/12 pt-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-8">
        <div aria-live="polite" aria-atomic="true" className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-foreground/55">
            <span className="text-accent">{activeNumber}</span>
            <span className="h-px w-6 bg-foreground/20" aria-hidden="true" />
            <span>{activeProject.category}</span>
          </div>
          <h3 className="mt-3 text-xl font-medium text-foreground sm:text-2xl">
            {activeUrl ? (
              <a
                href={activeUrl}
                target={opensInNewTab ? "_blank" : undefined}
                rel={opensInNewTab ? "noopener noreferrer" : undefined}
                className="transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {activeProject.title}
                {opensInNewTab ? (
                  <span className="sr-only">
                    ({translations[locale].common.opensInNewTab})
                  </span>
                ) : null}
              </a>
            ) : (
              activeProject.title
            )}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground/60 sm:text-base sm:leading-7">
            {activeProject.description}
          </p>
          <ul
            aria-label={`${activeProject.title} ${translations[locale].common.technologiesLabel}`}
            className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-foreground/55"
          >
            {activeProject.technologies.map((technology, index) => (
              <li key={technology} className="flex items-center gap-3">
                {index > 0 ? (
                  <span aria-hidden="true" className="h-3 w-px bg-foreground/15" />
                ) : null}
                {technology}
              </li>
            ))}
          </ul>
        </div>

        <div
          aria-hidden="true"
          className="flex items-center gap-3 font-mono text-[0.65rem] text-foreground/45 sm:min-w-32 sm:justify-end"
        >
          <span className="text-accent">{activeNumber}</span>
          <span className="relative h-px flex-1 overflow-hidden bg-foreground/12 sm:w-16 sm:flex-none">
            <span
              className="absolute inset-y-0 w-full bg-accent transition-transform duration-300"
              style={{
                transform: `scaleX(${(activeIndex + 1) / projects.length})`,
                transformOrigin: locale === "fa" ? "right" : "left",
              }}
            />
          </span>
          <span>{totalNumber}</span>
        </div>
      </div>
    </div>
  );
}