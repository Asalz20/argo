import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Argo — Operations Automation Studio",
  description:
    "Argo automates the work between decisions. From manual processes to operational flow.",
};

const navLinks = [
  { label: "How it works", href: "#how" },
  { label: "Where it fits", href: "#use-cases" },
  { label: "About", href: "#about" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="font-body antialiased">
        {/* ── Header ── */}
        <header className="sticky top-0 z-50 bg-charcoal/95 backdrop-blur-sm border-b border-slateDeep">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            {/* Wordmark */}
            <a href="/" className="font-display text-2xl font-semibold tracking-wide text-limestone">
              Argo
            </a>

            {/* Nav */}
            <nav className="hidden items-center gap-8 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-stone transition-colors hover:text-limestone"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#cta"
                className="rounded border border-bronze px-4 py-2 text-sm text-bronze transition-colors hover:bg-bronze hover:text-charcoal"
              >
                Request audit
              </a>
            </nav>

            {/* Mobile menu button */}
            <button
              className="flex flex-col gap-1.5 md:hidden"
              aria-label="Toggle menu"
              id="mobile-menu-toggle"
            >
              <span className="block h-0.5 w-6 bg-limestone" />
              <span className="block h-0.5 w-6 bg-limestone" />
              <span className="block h-0.5 w-6 bg-limestone" />
            </button>
          </div>
        </header>

        {/* ── Main content ── */}
        <main>{children}</main>

        {/* ── Footer ── */}
        <footer className="border-t border-slateDeep bg-charcoal px-6 py-12">
          <div className="mx-auto max-w-6xl text-center">
            <p className="font-display text-lg text-stone">
              Argo &mdash; systems that move your business forward.
            </p>
            <p className="mt-2 text-sm text-stone/60">
              &copy; {new Date().getFullYear()} Argo. All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
