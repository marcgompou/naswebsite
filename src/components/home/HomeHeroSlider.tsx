"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { HeroSlide } from "@/lib/heroSlides";

const INTERVAL_MS = 6500;

type Props = {
  slides: HeroSlide[];
  /** Affichés uniquement s’il n’y a aucune image hero (dossier vide). */
  fallbackBadge: string;
  fallbackHeadline: string;
  fallbackLead: string;
  hrefContact: string;
  hrefServices: string;
  labelContact: string;
  labelServices: string;
  prevLabel: string;
  nextLabel: string;
  /** Libellés d’accessibilité pour chaque point du carrousel (précalculés côté serveur). */
  slideDotLabels: string[];
};

export function HomeHeroSlider({
  slides,
  fallbackBadge,
  fallbackHeadline,
  fallbackLead,
  hrefContact,
  hrefServices,
  labelContact,
  labelServices,
  prevLabel,
  nextLabel,
  slideDotLabels,
}: Props) {
  const [index, setIndex] = useState(0);
  const len = slides.length;
  const next = useCallback(() => {
    if (len < 1) return;
    setIndex((i) => (i + 1) % len);
  }, [len]);
  const prev = useCallback(() => {
    if (len < 1) return;
    setIndex((i) => (i - 1 + len) % len);
  }, [len]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches || len <= 1) return;
    const id = window.setInterval(next, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [next, len]);

  const active = len > 0 ? slides[index] : null;
  const badge = active?.badge ?? fallbackBadge;
  const headline = active?.headline ?? fallbackHeadline;
  const lead = active?.lead ?? fallbackLead;

  return (
    <section
      className="relative min-h-[calc(100dvh-4rem)] w-full overflow-hidden bg-brand-navy text-white sm:min-h-[calc(100dvh-4.25rem)]"
      aria-labelledby="hero-title"
    >
      {len > 0 ? (
        slides.map((slide, i) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-[900ms] ease-out ${
              i === index ? "z-0 opacity-100" : "z-0 opacity-0"
            }`}
            aria-hidden={i !== index}
          >
            <Image
              src={slide.src}
              alt={i === index ? slide.alt : ""}
              fill
              priority={i === 0}
              className={`object-cover object-center ${i === index ? "hero-image-active" : "scale-100"}`}
              sizes="100vw"
            />
          </div>
        ))
      ) : (
        <div
          className="absolute inset-0 z-0 bg-[linear-gradient(155deg,#071525_0%,#0f2847_42%,#111827_100%)]"
          aria-hidden
        />
      )}

      <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(6,10,18,0.94)_0%,rgba(6,10,18,0.74)_43%,rgba(6,10,18,0.22)_100%)]" aria-hidden />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_82%_18%,rgba(11,132,243,0.32),transparent_30%),radial-gradient(circle_at_12%_85%,rgba(227,27,35,0.28),transparent_32%)] mix-blend-screen" aria-hidden />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40 bg-[linear-gradient(0deg,#ffffff_0%,rgba(255,255,255,0)_100%)]"
        aria-hidden
      />

      <div className="relative z-[2] mx-auto flex min-h-[calc(100dvh-4rem)] max-w-6xl flex-col justify-center px-4 pb-32 pt-16 sm:min-h-[calc(100dvh-4.25rem)] sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <div key={len > 0 ? index : "fallback"}>
            <p className="inline-flex max-w-full border-l-4 border-brand-gold bg-white/10 px-4 py-2 text-xs font-semibold uppercase leading-snug tracking-wide text-white backdrop-blur sm:text-[0.8125rem]">
              {badge}
            </p>
            <h1
              id="hero-title"
              className="mt-5 max-w-4xl text-4xl font-bold leading-tight text-white drop-shadow-md text-balance sm:text-5xl lg:text-6xl"
            >
              {headline}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-stone-100 drop-shadow text-pretty sm:text-lg">
              {lead}
            </p>
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href={hrefContact}
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-brand-gold px-6 text-sm font-semibold text-white shadow-lg transition hover:bg-brand-gold/90"
            >
              {labelContact}
            </Link>
            <Link
              href={hrefServices}
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/55 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              {labelServices}
            </Link>
          </div>
        </div>

        {len > 1 ? (
          <div className="absolute inset-x-4 bottom-8 mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 sm:inset-x-6 lg:inset-x-8">
            <div className="flex gap-2" role="tablist" aria-label="Slides">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={slideDotLabels[i] ?? `Slide ${i + 1}`}
                  className={`h-2.5 rounded-sm transition-all ${
                    i === index ? "w-10 bg-brand-gold" : "w-5 bg-white/45 hover:bg-white/70"
                  }`}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={prev}
                className="rounded-md border border-white/25 bg-white/10 p-2.5 text-white backdrop-blur transition hover:bg-white/20"
                aria-label={prevLabel}
              >
                <Chevron dir="left" />
              </button>
              <button
                type="button"
                onClick={next}
                className="rounded-md border border-white/25 bg-white/10 p-2.5 text-white backdrop-blur transition hover:bg-white/20"
                aria-label={nextLabel}
              >
                <Chevron dir="right" />
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d={dir === "left" ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"}
      />
    </svg>
  );
}
