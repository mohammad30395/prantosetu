import type { Metadata } from "next";
import type { ReactNode } from "react";
import { initializeTheme } from "@/components/ui/theme-preference";
import { primarySdg, secondarySdgTargets } from "@/data/sdg-alignment";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "PrantoSetu | Round 1 Prototype",
  description: `PrantoSetu is a static preview of an NGO platform for equitable resource allocation, community asset management, and responsible microcredit in Bangladesh. Primary SDG Target ${primarySdg.target}. Secondary targets ${secondarySdgTargets.map(({ target }) => target).join(", ")}.`,
  icons: { icon: { url: "/branding/favicon.svg", type: "image/svg+xml" } },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initializeTheme }} />
      </head>
      <body className="flex min-h-svh flex-col bg-tone-canvas font-body text-tone-primary">
        {children}
      </body>
    </html>
  );
}
