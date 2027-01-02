import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/hooks/use-auth";
import { ToastProvider } from "@/components/ui/toast";
import { I18nProvider } from "@/lib/i18n/context";
import { ThemeProvider } from "@/components/theme-provider";
import { SITE } from "@/lib/referencement";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  // « ./ » designe la page en cours : chacune annonce sa propre adresse.
  alternates: { canonical: "./" },
  // Preuve de propriete pour Google Search Console. Publique, et a garder :
  // Google la relit, et retire l'acces si elle disparait.
  verification: { google: "B1iV4hqaUxv3BfnLKQVw2P4nunS4h1M5fan8qWci8fo" },
  // Titre et description sont repris de chaque page ; l'image vient de
  // app/opengraph-image.png.
  openGraph: { type: "website", siteName: "Nexora", locale: "en_US", url: "./" },
  title: "Nexora — AI coding assistant for VS Code, JetBrains and your terminal",
  description: "Claude, Gemini and DeepSeek in VS Code, JetBrains and the command line. One subscription, no API key to paste.",
  keywords: ["AI", "VS Code", "JetBrains", "CLI", "extension", "Claude", "Gemini", "DeepSeek", "code completion", "developer tools"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <ThemeProvider>
          <I18nProvider>
            <AuthProvider>
              <ToastProvider>
                {children}
              </ToastProvider>
            </AuthProvider>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
