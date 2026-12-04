import type { ReactNode } from "react";
import { LandingIcon, type LandingIconName } from "@/components/landing/landing-icon";
import { Card } from "@/components/ui/card";

type HeroInformationCardProps = {
  title: string;
  icon: LandingIconName;
  children: ReactNode;
};

export function HeroInformationCard({ title, icon, children }: HeroInformationCardProps) {
  return (
    <Card as="article" className="hero-information-card">
      <h3><LandingIcon name={icon} />{title}</h3>
      {children}
    </Card>
  );
}
