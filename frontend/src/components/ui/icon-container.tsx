import type { ReactNode } from "react";

export function IconContainer({ children }: { children: ReactNode }) {
  return <span className="icon-container" aria-hidden="true">{children}</span>;
}
