import type { Metadata } from "next";
import { JetBrains_Mono, SUSE } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const bodyMono = JetBrains_Mono({
  variable: "--font-body-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const headingFont = SUSE({
  variable: "--font-suse",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Crow RP Wiki",
  description: "A minimalist, text-forward roleplay wiki and lore archive.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodyMono.variable} ${headingFont.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg-base font-body text-text-primary">
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-accent-secondary px-4 py-5 text-center text-[0.62rem] tracking-[0.16em] text-accent-secondary sm:px-6 sm:py-6 sm:text-[0.68rem] lg:px-8">
            ...watching from the rafters.
          </footer>
        </div>
      </body>
    </html>
  );
}
