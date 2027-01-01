import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@reactedge/contactus/styles.css";
import "@reactedge/sellerlisting/styles.css";
import "./globals.css";
import { siteName } from "@/lib/page-metadata";
import { CookieConsent } from "@reactedge/cookie-consent";
import "@reactedge/cookie-consent/styles.css";
import { getSiteUrl } from "@/lib/site-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: siteName,
  description: "Trader Club connects you with independent tradespeople, educators and professional service providers.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="flex-1">
          {children}
        </div>
        <CookieConsent
          gtmId={process.env.NEXT_PUBLIC_GTM_ID}
          storageKey={process.env.NEXT_PUBLIC_GTM_COOKIE?.trim() || "trader-club:analytics-consent"}
          privacyPolicyUrl="/privacy#cookies"
        />
      </body>
    </html>
  );
}
