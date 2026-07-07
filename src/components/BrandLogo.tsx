import Image from "next/image";
import { brandAssets, brandLogoAlt } from "@/lib/branding";
import { site } from "@/lib/site";

type Props = {
  /** Hauteur du bloc logo */
  heightClass?: string;
  /** Largeur max du logo */
  widthClass?: string;
  className?: string;
  priority?: boolean;
};

export function BrandLogo({
  heightClass = "h-10 sm:h-11",
  widthClass = "w-[148px] sm:w-[168px]",
  className = "",
  priority = false,
}: Props) {
  return (
    <span
      className={`relative inline-block shrink-0 ${heightClass} ${widthClass} ${className}`}
    >
      <Image
        src={brandAssets.logo}
        alt={`${brandLogoAlt} — ${site.name}`}
        fill
        className="object-contain object-left"
        sizes="168px"
        priority={priority}
      />
    </span>
  );
}
