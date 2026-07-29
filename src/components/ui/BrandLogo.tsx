import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
  href?: string;
}

export function BrandLogo({
  className = "",
  showText = true,
  size = "md",
  href = "/",
}: BrandLogoProps) {
  const iconSize = size === "sm" ? 28 : size === "lg" ? 44 : 36;
  const logoHeight = size === "sm" ? 32 : size === "lg" ? 48 : 40;

  const content = (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {showText ? (
        <Image
          src="/logo.png"
          alt="ResumeKraft Logo"
          width={180}
          height={logoHeight}
          className="h-auto max-h-10 w-auto object-contain"
          priority
        />
      ) : (
        <Image
          src="/logo-icon.png"
          alt="ResumeKraft Icon"
          width={iconSize}
          height={iconSize}
          className="object-contain"
          priority
        />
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
