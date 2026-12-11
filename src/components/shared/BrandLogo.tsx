import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  theme?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ theme = "light", className }: BrandLogoProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "inline-flex items-center select-none",
        isDark && "rounded-xl bg-white px-3.5 py-2 shadow-xs",
        className
      )}
    >
      <Image
        src="/images/qs-logo.png"
        alt="QS PayAsYouGo International Limited"
        width={734}
        height={395}
        priority
        className={cn(
          "w-auto object-contain",
          isDark ? "h-11 sm:h-12" : "h-11 sm:h-12"
        )}
      />
    </div>
  );
}
