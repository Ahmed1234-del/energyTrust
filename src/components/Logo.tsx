import Image from "next/image";
import { siteConfig } from "@/lib/site";

type LogoSize = "header" | "footer" | "hero";

type LogoProps = {
  size?: LogoSize;
  className?: string;
  priority?: boolean;
};

const sizeClasses: Record<LogoSize, string> = {
  header: "h-auto w-40 sm:w-48 md:w-56",
  footer: "h-auto w-52 sm:w-60",
  hero: "h-auto w-full max-w-xl",
};

export function Logo({
  size = "header",
  className = "",
  priority = false,
}: LogoProps) {
  return (
    <Image
      src={siteConfig.logo}
      alt={siteConfig.name}
      width={siteConfig.logoWidth}
      height={siteConfig.logoHeight}
      className={`${sizeClasses[size]} ${className}`.trim()}
      priority={priority}
    />
  );
}
