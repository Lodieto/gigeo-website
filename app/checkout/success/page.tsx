import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Merci pour votre achat — GIGEO",
  description: "Votre paiement a été confirmé. Bienvenue dans la communauté GIGEO.",
};

export default function SuccessPage() {
  return (
    <div style={{ background: '#080C18', minHeight: '100vh' }} className="grid-bg">
      <div
        className="orb"
        style={{
          width: '600px', height: '600px',
          background: 'radial-gradient(circle, rgba(30,111,255,0.12) 0%, transparent 70%)',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          position: 'fixed',
        }}
      />

      <div className="relative min-h-screen flex items-center justify-center px-6">
        <div
          className="max-w-lg w-full text-center p-12 rounded-3xl"
          style={{
            background: 'linear-gradient(135deg, rgba(30,111,255,0.08), rgba(0,207,255,0.04))',
            border: '1px solid rgba(30,111,255,0.2)',
          }}
        >
          {/* Success icon */}
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8"
            style={{
              background: 'linear-gradient(135deg, rgba(74,222,128,0.15), rgba(74,222,128,0.05))',
              border: '1px solid rgba(74,222,128,0.3)',
            }}
          >
            <svg className="w-10 h-10" style={{ color: '#4ADE80' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#4ADE80' }}>
            Paiement confirmé
          </p>

          <h1 className="font-bold mb-4" style={{ fontFamily: 'Syne, sans-serif', fontSize: '2rem', color: '#F0EDE8' }}>
            Merci pour votre achat !
          </h1>

          <p className="text-sm leading-relaxed mb-8" style={{ color: '#8A8FA8' }}>
            Votre commande a été confirmée. Vous allez recevoir un email de confirmation avec vos accès dans les prochaines minutes.
          </p>

          <div
            className="p-5 rounded-2xl mb-8 text-left"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid #1A2040' }}
          >
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#8A8FA8' }}>
              Prochaines étapes
            </p>
            <ul className="space-y-3">
              {[
                "Vérifiez votre boîte email (y compris les spams)",
                "Accédez à votre contenu depuis le lien reçu",
                "Rejoignez la communauté privée GEO",
                "Appliquez les recommandations dès aujourd'hui",
              ].map((step, i) => (
                <li key={step} className="flex items-center gap-3 text-sm" style={{ color: '#8A8FA8' }}>
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{ background: 'rgba(30,111,255,0.15)', color: '#1E6FFF' }}
                  >
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/"
              className="flex-1 inline-flex items-center justify-center gap-2 text-sm font-medium py-3 rounded-xl transition-all"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#F0EDE8',
                fontFamily: 'DM Sans, sans-serif',
              }}
            >
              Retour à l'accueil
            </Link>
            <Link
              href="/contact"
              className="flex-1 inline-flex items-center justify-center gap-2 text-sm font-medium py-3 rounded-xl transition-all"
              style={{
                background: 'rgba(30,111,255,0.1)',
                border: '1px solid rgba(30,111,255,0.3)',
                color: '#5A9BFF',
                fontFamily: 'DM Sans, sans-serif',
              }}
            >
              Contacter le support
            </Link>
          </div>

          <p className="text-xs mt-6" style={{ color: '#8A8FA8' }}>
            Un problème ? Écrivez-nous à{' '}
            <a href="mailto:contact@gigeo.fr" style={{ color: '#5A9BFF' }}>contact@gigeo.fr</a>
          </p>
        </div>
      </div>
    </div>
  );
}
