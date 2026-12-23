import { AuraStudioZaMark } from "./aurastudioza-mark";
import { FestiveHat } from "./festive-hat";

type BrandLogoProps = {
  href?: string | null;
  variant?: "compact" | "hero";
};

export function BrandLogo({ href = "/", variant = "compact" }: BrandLogoProps) {
  const mark = (
    <span
      className={
        variant === "hero" ? "brand-mark-wrap brand-mark-wrap-hero" : "brand-mark-wrap brand-mark-wrap-compact"
      }
    >
      <AuraStudioZaMark
        variant={variant}
        className={variant === "hero" ? "brand-mark-hero" : "brand-mark-compact"}
      />
      <FestiveHat />
    </span>
  );

  const shellClass =
    variant === "compact"
      ? "brand brand-logo brand-logo-alive"
      : "brand brand-logo brand-logo-static";

  if (href === null) {
    return <span className={shellClass}>{mark}</span>;
  }

  return (
    <a href={href} className={shellClass} aria-label="AuraStudioZa Home">
      {mark}
    </a>
  );
}
