import "@fontsource-variable/baloo-2";
import "@fontsource/hind/400.css";
import "@fontsource/hind/500.css";
import "@fontsource/hind/600.css";
import "@fontsource/hind/700.css";
import "./globals.css";

import type { Metadata } from "next";
import type { ReactNode } from "react";

import { PrivacyAnalytics } from "@/components/ui/PrivacyAnalytics";

export const metadata: Metadata = {
  title: {
    default: "Kabad Se Jugaad · Amar Swarup Foundation, Nagpur",
    template: "%s · Kabad Se Jugaad",
  },
  description:
    "Public impact dashboard, pickup requests, and circular community work by Amar Swarup Foundation, Nagpur (Reg. F-0037667(NGP)).",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-bg text-ink antialiased">
        {children}
        <PrivacyAnalytics />
      </body>
    </html>
  );
}
