import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Link from "next/link";
import { Wordmark } from "@ark/ui";
import "@ark/ui/tokens.css";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://4rk.app"),
  title: { default: "Ark", template: "%s — Ark" },
  description: "Built in silence.",
  openGraph: { title: "Ark", description: "Built in silence.", url: "https://4rk.app", images: ["/og.png"] },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, "/favicon.ico"], apple: "/apple-touch-icon.png" },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = { themeColor: "#0e0e0e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable} ${mono.variable}`}>
      <body>
        <header className="nav">
          <Link href="/" className="home" aria-label="Ark — home">
            <Wordmark height={18} />
          </Link>
          <nav className="links" aria-label="Main">
            <Link href="/projects">Projects</Link>
            <Link href="/demos">Demos</Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
