import type { ReactNode } from "react";

export function Card({ as: Element = "div", children, className = "" }: {
  as?: "article" | "div";
  children: ReactNode;
  className?: string;
}) {
  return <Element className={`card ${className}`}>{children}</Element>;
}
