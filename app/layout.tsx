import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Link from "next/link";

const itcAnna = localFont({
  src: "./ITC Anna Regular.otf",
  variable: "--font-itc-anna",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Venezia Ice | Café & Glacier Artisanal",
  description: "Découvrez l'excellence de la pâtisserie et des glaces artisanales chez Venezia Ice.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${itcAnna.variable} ${sora.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/30 font-sans">
        <header className="sticky top-0 z-50 w-full border-b border-foreground/5 bg-background/80 backdrop-blur-md">
          <div className="container mx-auto flex h-24 items-center justify-between px-4">
            <Link href="/" className="inline-flex items-center group">
              <div className="bg-primary px-4 py-2 -skew-x-12 transition-transform duration-500 group-hover:skew-x-0 shadow-lg">
                <span className="text-white font-logo font-bold text-3xl md:text-4xl tracking-tighter skew-x-12 group-hover:skew-x-0 inline-block transition-transform duration-500 leading-none pt-1">
                  VENEZIA <span className="opacity-80">ICE</span>
                </span>
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-10 text-[10px] font-bold uppercase tracking-[0.3em]">
              <Link href="/" className="hover:text-primary transition-colors">Accueil</Link>
              <Link href="/categories" className="hover:text-primary transition-colors">La Carte</Link>
              <Link href="/#a-propos" className="hover:text-primary transition-colors">À Propos</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-foreground/5 py-20 bg-muted/30">
          <div className="container mx-auto px-4 text-center">
            <div className="bg-primary inline-block px-6 py-3 mb-8 -skew-x-12 shadow-md">
               <span className="text-white font-logo font-bold text-4xl skew-x-12 inline-block leading-none pt-1">
                VENEZIA ICE
              </span>
            </div>
            <p className="text-sm text-foreground/60 max-w-md mx-auto mb-10 leading-relaxed font-medium italic">
              L&apos;art de la glace et du café italien au cœur de votre ville. Tradition, passion et excellence magenta.
            </p>
            <div className="flex justify-center gap-10 text-[10px] uppercase tracking-widest font-bold">
              <Link href="https://www.instagram.com/venezia_ice_officiel?igsh=MWIxOWJ0ZjQxcWk0dg==/" className="hover:text-primary transition-colors">Instagram</Link>
              <Link href="/" className="hover:text-primary transition-colors">Facebook</Link>
            </div>
            <p className="mt-16 text-[10px] uppercase tracking-[0.4em] opacity-30">
              © 2026 Venezia Ice. Tous droits réservés.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
