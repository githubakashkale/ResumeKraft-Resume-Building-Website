import Image from "next/image";
import Link from "next/link";
import {
  BRAND_ICON_LOGO_PATH,
  BRAND_PRIMARY_LOGO_PATH,
} from "@/lib/brand-assets";

interface BrandLogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
  href?: string;
  variant?: "default" | "inverse";
}

export function BrandLogo({
  className = "",
  showText = true,
  size = "md",
  href = "/",
  variant = "default",
}: BrandLogoProps) {
  const iconSize = size === "sm" ? 28 : size === "lg" ? 44 : 36;
  const textSize =
    size === "sm" ? "text-lg" : size === "lg" ? "text-2xl" : "text-xl";
  const wordmarkSize =
    size === "sm"
      ? { width: 132, height: 44, maxHeight: "max-h-8" }
      : size === "lg"
        ? { width: 204, height: 68, maxHeight: "max-h-12" }
        : { width: 164, height: 55, maxHeight: "max-h-10" };

  const usesWordmark = showText && variant === "default";

  const content = (
    <div className={`flex items-center gap-2.5 text-current ${className}`}>
      {usesWordmark ? (
        <Image
          src={BRAND_PRIMARY_LOGO_PATH}
          alt="ResumeKraft"
          width={wordmarkSize.width}
          height={wordmarkSize.height}
          className={`h-auto w-auto object-contain ${wordmarkSize.maxHeight}`}
          priority
        />
      ) : (
        <Image
          src={BRAND_ICON_LOGO_PATH}
          alt={showText ? "" : "ResumeKraft"}
          width={iconSize}
          height={iconSize}
          className="shrink-0 object-contain"
          priority
          aria-hidden={showText}
        />
      )}
      {showText && !usesWordmark && (
        <span
          className={`font-display font-bold leading-none tracking-normal text-current ${textSize}`}
        >
          Resume<span className="text-landing-blue">Kraft</span>
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex items-center">
        {content}
      </Link>
    );
  }

  return content;
}
