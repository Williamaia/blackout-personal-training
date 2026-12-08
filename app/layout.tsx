import { BlackoutProvider } from "@/hooks/blackout-provider";
import { RegisterSW } from "@/components/layout/register-sw";
import { getPublicSupabaseConfig } from "@/lib/supabase/env";
import type { Metadata, Viewport } from "next";
import { Archivo_Black, Bricolage_Grotesque, DM_Sans } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const brand = Archivo_Black({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-archivo",
});

const display = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  variable: "--font-bricolage",
});

const sans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: {
    default: "BLACKOUT",
    template: "%s · BLACKOUT",
  },
  description: "TRAIN HARD. TRACK EVERYTHING. App pessoal de treinos de musculação.",
  applicationName: "BLACKOUT",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "BLACKOUT",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const { url, anonKey } = getPublicSupabaseConfig();

  return (
    <html
      lang="pt-BR"
      className={`${brand.variable} ${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg font-sans text-white">
        <BlackoutProvider supabaseUrl={url} supabaseAnonKey={anonKey}>
          {children}
          <RegisterSW />
        </BlackoutProvider>
      </body>
    </html>
  );
}
