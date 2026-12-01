import type { ReactNode } from "react";
import { LandingIcon, type LandingIconName } from "@/components/landing/landing-icon";
import { Card } from "@/components/ui/card";

type HeroInformationCardProps = {
  title: string;
  icon: LandingIconName;
  position: "functionality" | "inventory" | "passport" | "plan";
  children: ReactNode;
};

export function HeroInformationCard({ title, icon, position, children }: HeroInformationCardProps) {
  return (
    <Card as="article" className={`hero-information-card hero-card--${position}`}>
      <h3><LandingIcon name={icon} />{title}</h3>
      {children}
    </Card>
  );
}
