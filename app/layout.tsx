import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "GIGEO — Visibilité IA pour les entreprises françaises",
  description: "Le trafic IA a été multiplié par 30 en un an. Soyez citée par ChatGPT, Gemini et Perplexity. GIGEO vous aide à entrer dans les réponses des IA — simplement, rapidement.",
  keywords: "GEO, Generative Engine Optimization, visibilité IA, ChatGPT, Perplexity, Gemini, SEO IA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <script
          src="https://phospho-nanocorp-prod--nanocorp-api-fastapi-app.modal.run/beacon/snippet.js?s=gigeo"
          defer
        />
      </head>
      <body>
        {/* Navigation */}
        <nav className="nav-blur fixed top-0 left-0 right-0 z-50">
          <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shadow-lg"
                style={{ background: 'linear-gradient(135deg, #1E6FFF, #00CFFF)', boxShadow: '0 4px 12px rgba(30,111,255,0.3)' }}
              >
                <span className="text-white font-bold text-sm" style={{ fontFamily: 'Syne, sans-serif' }}>G</span>
              </div>
              <span className="text-white font-bold text-lg tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
                GIGEO
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {[
                { label: 'Accueil', href: '/' },
                { label: 'Offres', href: '/offres' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm transition-colors duration-200 nav-link"
                  style={{ color: '#8A8FA8' }}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <a
              href="https://buy.stripe.com/9B6dRab9G7uTayS64zeOd2N"
              className="btn-shine hidden md:inline-flex items-center gap-2 text-white text-sm font-medium px-4 py-2 rounded-lg transition-all duration-200"
              style={{
                background: '#1E6FFF',
                boxShadow: '0 4px 16px rgba(30,111,255,0.25)',
                fontFamily: 'DM Sans, sans-serif'
              }}
            >
              Commencer
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>

            <a
              href="https://buy.stripe.com/9B6dRab9G7uTayS64zeOd2N"
              className="md:hidden text-sm font-medium"
              style={{ color: '#1E6FFF' }}
            >
              Commencer →
            </a>
          </div>
        </nav>

        <main className="pt-16">{children}</main>

        {/* Footer */}
        <footer style={{ borderTop: '1px solid #1A2040', background: '#080C18', marginTop: '5rem' }}>
          <div className="max-w-6xl mx-auto px-6 py-16">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
              <div className="md:col-span-2">
                <Link href="/" className="flex items-center gap-2 mb-4">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #1E6FFF, #00CFFF)' }}
                  >
                    <span className="text-white font-bold text-sm" style={{ fontFamily: 'Syne, sans-serif' }}>G</span>
                  </div>
                  <span className="text-white font-bold text-lg" style={{ fontFamily: 'Syne, sans-serif' }}>GIGEO</span>
                </Link>
                <p className="text-sm leading-relaxed max-w-xs" style={{ color: '#8A8FA8' }}>
                  Rendez votre entreprise visible pour l'IA. Simplement, rapidement, dès 5,99 €.
                </p>
                <div className="mt-6 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#4ADE80' }} />
                  <span className="text-xs" style={{ color: '#8A8FA8' }}>Service actif</span>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#8A8FA8' }}>Navigation</p>
                <ul className="space-y-3">
                  {[
                    { label: 'Accueil', href: '/' },
                    { label: 'Nos offres', href: '/offres' },
                    { label: 'Contact', href: '/contact' },
                  ].map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm transition-colors" style={{ color: '#8A8FA8' }}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#8A8FA8' }}>Offres</p>
                <ul className="space-y-3">
                  {['Guide GEO — 5,99 €', 'Audit GEO Express — 14,99 €', 'GEO Monitor — 29,99 €/mois'].map((item) => (
                    <li key={item}>
                      <a href="https://buy.stripe.com/9B6dRab9G7uTayS64zeOd2N" className="text-sm transition-colors" style={{ color: '#8A8FA8' }}>
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8" style={{ borderTop: '1px solid #1A2040' }}>
              <p className="text-xs" style={{ color: '#8A8FA8' }}>
                © {new Date().getFullYear()} GIGEO. Tous droits réservés.
              </p>
              <p className="text-xs" style={{ color: '#8A8FA8' }}>contact@gigeo.fr</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
