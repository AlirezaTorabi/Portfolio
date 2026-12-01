import Image from "next/image";
import AnimatedHeading from "@/components/ui/AnimatedHeading";
import { Button } from "@/components/ui/button";
import { Highlighter } from "@/components/ui/highlighter";
import Magnetic from "@/components/ui/Magnetic";
import Reveal from "@/components/ui/Reveal";
import { formatNumber, translations, type Locale } from "@/lib/translations";

const toolkit = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
] as const;

export default function Hero({ locale = "en" }: { locale?: Locale }) {
  const copy = translations[locale].hero;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[80svh] w-full flex-col overflow-hidden"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 pb-5 pt-14 sm:px-8 sm:pb-6 sm:pt-18 lg:px-10 lg:pt-18">
        <div className="grid flex-1 grid-cols-1 content-center items-center gap-y-5 py-5 sm:gap-y-7 sm:py-6 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:grid-rows-[auto_auto] md:gap-x-8 lg:gap-x-12 lg:gap-y-6 lg:py-7 xl:gap-x-16">
          <div className="order-1 min-w-0 lg:col-start-1 lg:row-start-1 lg:self-end">
            <Reveal delay={0.12}>
              <div className="mb-4 flex justify-center md:justify-start">
                <p className="inline-flex w-fit max-w-full min-w-0 items-center gap-2.5 rounded-[8px] border border-border/20 bg-card/10 px-2.5 py-1 text-[0.6875rem] font-medium text-foreground/75 shadow-[0_4px_10px_rgba(15,23,42,0.015)] backdrop-blur-sm sm:text-sm">
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_8px_color-mix(in_srgb,var(--accent)_55%,transparent)]"
                  />
                  <span className="min-w-0">{copy.role}</span>
                </p>
              </div>
            </Reveal>

            <AnimatedHeading
              as="h1"
              id="hero-title"
              mode="line"
              start="load"
              delay={0.18}
              className="text-[clamp(2.4rem,12vw,7rem)] font-medium leading-[0.9] tracking-[-0.045em] text-foreground"
              style={
                locale === "fa"
                  ? { fontFamily: "var(--font-rakkas), serif" }
                  : { fontFamily: "var(--font-caveat), cursive", fontWeight: 600 }
              }
              lines={[
                { text: `${copy.name[0]} ${copy.name[1]}`, className: "md:hidden" },
                { text: copy.name[0], className: "hidden md:block" },
                {
                  text: copy.name[1],
                  className: "hidden md:block ps-[0.08em] md:ps-[0.12em] lg:ps-[0.16em]",
                },
              ]}
            />
          </div>

          <div className="order-2 min-w-0 md:col-start-2 md:row-span-2 md:row-start-1 md:self-center">
            <div className="relative">
              <div className="overflow-hidden rounded-[1.4rem] border border-foreground/12 bg-card/90 shadow-[0_32px_80px_-40px_rgba(15,23,42,0.38)] backdrop-blur-md">
                <div className="flex items-center justify-between gap-3 border-b border-foreground/10 px-4 py-3 sm:px-5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="shrink-0 font-mono text-xs font-medium text-accent">01</span>
                    <span aria-hidden="true" className="h-4 w-px shrink-0 bg-foreground/15" />
                    <span className="truncate font-mono text-[0.6rem] uppercase tracking-[0.08em] text-foreground/55">
                      {locale === "fa" ? "نمونه‌کار / رابط کاربری" : "Selected work / UI design"}
                    </span>
                  </div>
                  <span aria-hidden="true" className="flex shrink-0 items-center gap-1.5">
                    <span className="size-2.5 rounded-full bg-[#1767ff] ring-1 ring-foreground/10" />
                    <span className="size-2.5 rounded-full bg-[#102766] ring-1 ring-foreground/10" />
                    <span className="size-2.5 rounded-full bg-[#f7f8fb] ring-1 ring-foreground/15" />
                  </span>
                </div>
                <div className="relative isolate overflow-hidden bg-background/75 px-3 py-3 sm:px-5 sm:py-5">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(color-mix(in_srgb,var(--foreground)_13%,transparent)_0.7px,transparent_0.7px)] [background-size:18px_18px]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 rounded-[1rem] border border-foreground/8 sm:inset-4"
                  />
                  <Image
                    src="/hero-img/Professional%20UI_UX%20Creative%20Vector.png"
                    alt="Professional UI/UX creative vector illustration"
                    width={1034}
                    height={1002}
                    preload
                    sizes="(max-width: 1023px) 90vw, 46vw"
                    className="relative z-10 mx-auto h-auto max-h-[18rem] w-auto max-w-full object-contain drop-shadow-[0_14px_20px_rgba(15,23,42,0.12)] sm:max-h-[32rem] sm:w-full"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="order-3 min-w-0 md:col-span-1 md:col-start-1 md:row-start-2 md:self-start">
            <p className="max-w-[28rem] text-pretty text-base leading-7 text-foreground/65 sm:leading-8">
              {locale === "en" ? (
                <>
                  <Highlighter
                    action="underline"
                    color="var(--accent)"
                    strokeWidth={1.5}
                    animationDuration={700}
                    padding={1.5}
                    isView
                    delay={1000}
                  >
                    I design and build
                  </Highlighter>
                  {" refined, responsive web experiences, with a focus on clear hierarchy, "}
                  <Highlighter
                    action="highlight"
                    color="var(--accent)"
                    strokeWidth={1.6}
                    animationDuration={700}
                    padding={1.2}
                    isView
                    delay={1000}
                  >
                    purposeful motion
                  </Highlighter>
                  {", and maintainable frontend code."}
                </>
              ) : (
                <>
                  <Highlighter
                    action="underline"
                    color="var(--accent)"
                    strokeWidth={1.5}
                    animationDuration={700}
                    padding={1.5}
                    isView
                    delay={1000}
                  >
                    تجربه‌های وب دقیق و واکنش‌گرا
                  </Highlighter>
                  {" طراحی و پیاده‌سازی می‌کنم؛ با تمرکز بر "}
                  <span>سلسله‌مراتب بصری روشن</span>
                  {"، "}
                  <Highlighter
                    action="highlight"
                    color="var(--accent)"
                    strokeWidth={1.6}
                    animationDuration={700}
                    padding={1.2}
                    isView
                    delay={1000}
                  >
                    حرکت هدفمند
                  </Highlighter>
                  {" و کدی که نگه‌داری‌اش ساده باشد."}
                </>
              )}
            </p>

            <Reveal delay={0.52}>
              <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 sm:mt-8">
                <Magnetic>
                  <Button asChild size="lg" className="group relative isolate min-h-12 overflow-hidden border border-border bg-foreground px-6 text-xs font-semibold text-background">
                    <a href="#work">
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 ${locale === "fa" ? "translate-x-full bg-gradient-to-l group-hover:-translate-x-full" : "-translate-x-full bg-gradient-to-r group-hover:translate-x-full"} from-transparent via-foreground/20 to-transparent transition-transform duration-700 motion-reduce:hidden`}
                      />
                      <span className="relative z-10 inline-flex items-center gap-4">
                        {copy.viewWork}
                        <span
                          aria-hidden="true"
                          className={`text-base transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${locale === "fa" ? "-scale-x-100" : ""}`}
                        >
                          ↗
                        </span>
                      </span>
                    </a>
                  </Button>
                </Magnetic>
                <Button asChild variant="ghost" size="lg" className="group relative h-12 px-5 text-xs font-medium text-foreground/80 hover:bg-transparent hover:text-foreground">
                  <a href="#contact">
                    {copy.contactMe}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-5 bottom-3 h-px ${locale === "fa" ? "origin-right" : "origin-left"} scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100 motion-reduce:transition-none`}
                    />
                  </a>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.58}>
          <div className="mt-2 border-t border-foreground/10 pt-6">
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-mono text-[0.6875rem] text-foreground/55">
                {copy.practice}
              </p>
              <p
                aria-hidden="true"
                dir="ltr"
                className="font-mono text-[0.6875rem] text-foreground/40"
              >
                {formatNumber(1, locale, 2)} — {formatNumber(3, locale, 2)}
              </p>
            </div>

            <ul className="mt-4 grid grid-cols-3 gap-x-4 gap-y-3 sm:gap-x-8">
              {copy.areas.map((area, index) => (
                <li key={area} className="min-w-0">
                  <span className="font-mono text-[0.6875rem] text-accent">
                    {formatNumber(index + 1, locale, 2)}
                  </span>
                  <p className="mt-1.5 text-base leading-6 text-foreground/80 sm:mt-2">
                    <span className="sm:hidden">{copy.shortAreas[index]}</span>
                    <span className="hidden sm:inline">{area}</span>
                  </p>
                  <p className="mt-1 hidden text-[0.7rem] leading-5 text-foreground/55 lg:block">
                    {copy.details[index]}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.64}>
          <div className="mt-4 flex items-center justify-between gap-6 pt-4">
            <a
              href="#work"
              className="group inline-flex min-h-11 items-center gap-3 text-[0.6875rem] font-medium text-foreground/60 transition-colors hover:text-foreground/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              <span>{copy.scrollToWork}</span>
              <span
                aria-hidden="true"
                className="relative block h-7 w-px overflow-hidden bg-foreground/15"
              >
                <span className="scroll-cue-line absolute inset-0 bg-accent" />
              </span>
              <span className="sr-only">{copy.toSelectedWork}</span>
            </a>

            <ul className="hidden items-center gap-4 font-mono text-[0.6875rem] text-foreground/40 sm:flex">
              {toolkit.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>

          </div>
        </Reveal>
      </div>
    </section>
  );
}
