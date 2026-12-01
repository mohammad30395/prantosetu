import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Aid360 AI | Round 1 Prototype",
  description:
    "A static preview of Aid360 AI, a proposed platform for equitable resource allocation and sustainable water asset management for NGOs in Bangladesh.",
  icons: { icon: { url: "/branding/favicon.svg", type: "image/svg+xml" } },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-svh flex-col bg-tone-canvas font-body text-tone-primary">
        {children}
      </body>
    </html>
  );
}
