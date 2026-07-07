import Image from "next/image";
import { pageBannerImage } from "@/lib/illustrations";

type Props = {
  title: string;
  eyebrow: string;
  imageAlt: string;
  description?: string;
};

/**
 * Bandeau haut des pages intérieures — image `public/asset/banniere.jpg`.
 */
export function PageBanner({ title, eyebrow, imageAlt, description }: Props) {
  return (
    <header className="relative isolate min-h-[min(44vh,440px)] w-full overflow-hidden border-b border-stone-200/80 bg-brand-navy sm:min-h-[min(50vh,520px)]">
      <Image
        src={pageBannerImage}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_42%] opacity-[0.42] saturate-[1.05]"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(105deg,rgba(10,10,10,0.92)_0%,rgba(10,10,10,0.72)_38%,rgba(10,10,10,0.35)_72%,rgba(11,132,243,0.12)_100%)]"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_90%_80%_at_0%_50%,rgba(227,27,35,0.18),transparent_55%)]"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" aria-hidden />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:px-8 lg:pb-24 lg:pt-40">
        <div className="max-w-3xl border-l-4 border-brand-gold pl-5 sm:pl-7">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold-light/95 sm:text-sm">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-white text-balance drop-shadow-sm sm:text-5xl lg:text-[3.25rem]">
            {title}
          </h1>
          {description ? (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone-200/95 text-pretty sm:text-lg">{description}</p>
          ) : null}
        </div>
      </div>
    </header>
  );
}
