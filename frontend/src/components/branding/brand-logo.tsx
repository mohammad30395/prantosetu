import Image from "next/image";

const logoFiles = {
  primary: "/branding/logo-primary.svg",
  dark: "/branding/logo-dark.svg",
  light: "/branding/logo-light.svg",
  symbol: "/branding/logo-symbol.svg",
} as const;

const sizes = { sm: 28, md: 36, lg: 48 } as const;

type BrandLogoProps = {
  variant?: keyof typeof logoFiles;
  size?: keyof typeof sizes;
  decorative?: boolean;
  className?: string;
};

export function BrandLogo({
  variant = "primary",
  size = "md",
  decorative = false,
  className,
}: BrandLogoProps) {
  const height = sizes[size];
  const width = variant === "symbol" ? height : Math.round(height * 3.5);

  return (
    <Image
      src={logoFiles[variant]}
      alt={decorative ? "" : "PrantoSetu"}
      width={width}
      height={height}
      className={className}
      loading="eager"
      unoptimized
    />
  );
}
