import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://igor-ulych-portfolio.pages.dev"),
  title: {
    default: "IGOR ULYCH® — Creative Developer & Digital Designer",
    template: "%s — IGOR ULYCH®",
  },
  description: "Independent creative developer and digital designer crafting distinctive digital experiences, brands and web products.",
  applicationName: "IGOR ULYCH® Portfolio",
  openGraph: {
    title: "IGOR ULYCH® — Creative Developer & Digital Designer",
    description: "Design with character. Code with purpose.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#10110f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
