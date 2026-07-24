import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sonnelicht — Setlists",
  description: "Repertorios de Sonnelicht, tributo a Rammstein",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-neutral-950 text-neutral-100">
        <header className="border-b border-neutral-800 bg-black">
          <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
            <Link href="/" className="text-lg font-bold tracking-wide">
              SONNELICHT <span className="text-red-600">{"// SETLISTS"}</span>
            </Link>
            <nav className="flex gap-6 text-sm font-medium text-neutral-300">
              <Link href="/" className="hover:text-white">
                Repertorios
              </Link>
              <Link href="/catalog" className="hover:text-white">
                Catálogo
              </Link>
              <Link href="/stats" className="hover:text-white">
                Stats
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
