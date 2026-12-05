import type { Metadata } from "next";
import type { ReactNode } from "react";
import { initializeWorkspaceSidebar } from "@/components/operations/sidebar-preference";
import { initializeTheme } from "@/components/ui/theme-preference";
import { primarySdg, secondarySdgTargets } from "@/data/sdg-alignment";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "PrantoSetu | Round 1 Prototype",
  description: `PrantoSetu is a static preview of an NGO platform for equitable resource allocation, community asset management, and responsible microcredit in Bangladesh. Primary SDG Target ${primarySdg.target}. Secondary targets ${secondarySdgTargets.map(({ target }) => target).join(", ")}.`,
  icons: {
    icon: [
      { url: "/branding/favicon-48.png", type: "image/png", sizes: "48x48" },
      { url: "/branding/favicon.svg?v=concept-3", type: "image/svg+xml", sizes: "any" },
    ],
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initializeTheme }} />
        <script dangerouslySetInnerHTML={{ __html: initializeWorkspaceSidebar }} />
      </head>
      <body className="flex min-h-svh flex-col bg-tone-canvas font-body text-tone-primary">
        {children}
      </body>
    </html>
  );
}
