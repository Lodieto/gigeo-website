import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact — GIGEO",
  description: "Contactez l'équipe GIGEO pour toute question sur nos offres GEO.",
};

const STRIPE_URL = "https://buy.stripe.com/9B6dRab9G7uTayS64zeOd2N";

export default function ContactPage() {
  return (
    <div style={{ background: '#080C18', minHeight: '100vh' }}>
      {/* Header */}
      <section className="relative overflow-hidden grid-bg" style={{ padding: '5rem 0 4rem' }}>
        <div
          className="orb orb-1"
          style={{
            width: '400px', height: '400px',
            background: 'radial-gradient(circle, rgba(30,111,255,0.12) 0%, transparent 70%)',
            top: '-150px', left: '-50px',
          }}
        />
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#1E6FFF' }}>
            Contact
          </p>
          <h1 className="font-bold mb-4"
            style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#F0EDE8' }}>
            Parlons de votre visibilité IA
          </h1>
          <p className="text-base max-w-xl mx-auto" style={{ color: '#8A8FA8' }}>
            Une question sur nos offres ? Un projet spécifique à discuter ? Écrivez-nous, nous répondons sous 24h.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section style={{ padding: '4rem 0' }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact form */}
            <div className="card-glow rounded-2xl p-8" style={{ background: '#0D1325' }}>
              <h2 className="font-bold mb-6" style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.3rem', color: '#F0EDE8' }}>
                Envoyez-nous un message
              </h2>
              <form
                action="mailto:contact@gigeo.fr"
                method="get"
                encType="text/plain"
                className="space-y-5"
              >
                <div>
                  <label className="block text-xs font-medium mb-2" style={{ color: '#8A8FA8' }}>
                    Nom complet
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Jean Dupont"
                    className="contact-input w-full text-sm px-4 py-3 rounded-xl outline-none transition-all duration-200"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid #1A2040',
                      color: '#F0EDE8',
                      fontFamily: 'DM Sans, sans-serif',
                    }}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium mb-2" style={{ color: '#8A8FA8' }}>
                    Email professionnel
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="jean@entreprise.fr"
                    className="contact-input w-full text-sm px-4 py-3 rounded-xl outline-none transition-all duration-200"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid #1A2040',
                      color: '#F0EDE8',
                      fontFamily: 'DM Sans, sans-serif',
                    }}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium mb-2" style={{ color: '#8A8FA8' }}>
                    Secteur d'activité
                  </label>
                  <select
                    name="secteur"
                    className="w-full text-sm px-4 py-3 rounded-xl outline-none"
                    style={{
                      background: '#0D1325',
                      border: '1px solid #1A2040',
                      color: '#8A8FA8',
                      fontFamily: 'DM Sans, sans-serif',
                    }}
                  >
                    <option value="">Choisir un secteur</option>
                    <option>Immobilier</option>
                    <option>Services habitat</option>
                    <option>Finance & Assurance</option>
                    <option>Santé</option>
                    <option>Hôtellerie & Tourisme</option>
                    <option>Mobilité & Auto</option>
                    <option>Commerce</option>
                    <option>Conseil & Juridique</option>
                    <option>Créatifs</option>
                    <option>Autre</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-2" style={{ color: '#8A8FA8' }}>
                    Message
                  </label>
                  <textarea
                    name="body"
                    rows={5}
                    placeholder="Décrivez votre projet ou vos questions..."
                    className="contact-input w-full text-sm px-4 py-3 rounded-xl outline-none transition-all duration-200 resize-none"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid #1A2040',
                      color: '#F0EDE8',
                      fontFamily: 'DM Sans, sans-serif',
                    }}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-shine w-full inline-flex items-center justify-center gap-2 text-sm font-semibold py-3.5 rounded-xl transition-all duration-200 text-white"
                  style={{
                    background: 'linear-gradient(135deg, #1E6FFF, #0052CC)',
                    boxShadow: '0 8px 24px rgba(30,111,255,0.25)',
                    fontFamily: 'DM Sans, sans-serif',
                  }}
                >
                  Envoyer le message
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </form>
            </div>

            {/* Contact info */}
            <div className="space-y-6">
              {/* Email direct */}
              <div className="card-glow p-6 rounded-2xl" style={{ background: '#0D1325' }}>
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(30,111,255,0.12)', border: '1px solid rgba(30,111,255,0.2)' }}
                  >
                    <svg className="w-5 h-5" style={{ color: '#1E6FFF' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-1" style={{ fontFamily: 'Syne, sans-serif', color: '#F0EDE8' }}>Email</p>
                    <a href="mailto:contact@gigeo.fr" className="text-sm" style={{ color: '#5A9BFF' }}>
                      contact@gigeo.fr
                    </a>
                    <p className="text-xs mt-1" style={{ color: '#8A8FA8' }}>Réponse sous 24h</p>
                  </div>
                </div>
              </div>

              {/* Response time */}
              <div className="card-glow p-6 rounded-2xl" style={{ background: '#0D1325' }}>
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.2)' }}
                  >
                    <svg className="w-5 h-5" style={{ color: '#4ADE80' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-1" style={{ fontFamily: 'Syne, sans-serif', color: '#F0EDE8' }}>Disponibilité</p>
                    <p className="text-sm" style={{ color: '#8A8FA8' }}>Lundi – Vendredi, 9h – 18h</p>
                    <p className="text-xs mt-1" style={{ color: '#8A8FA8' }}>Basé en France</p>
                  </div>
                </div>
              </div>

              {/* Quick access */}
              <div
                className="p-6 rounded-2xl"
                style={{
                  background: 'linear-gradient(135deg, rgba(30,111,255,0.08), rgba(0,207,255,0.04))',
                  border: '1px solid rgba(30,111,255,0.2)',
                }}
              >
                <h3 className="font-semibold mb-3" style={{ fontFamily: 'Syne, sans-serif', color: '#F0EDE8', fontSize: '0.95rem' }}>
                  Prêt à démarrer ?
                </h3>
                <p className="text-xs leading-relaxed mb-4" style={{ color: '#8A8FA8' }}>
                  Ne perdez pas de temps — accédez directement à nos offres et commencez votre optimisation GEO aujourd'hui.
                </p>
                <div className="space-y-2">
                  <a
                    href={STRIPE_URL}
                    className="btn-shine flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-medium"
                    style={{
                      background: 'rgba(30,111,255,0.1)',
                      border: '1px solid rgba(30,111,255,0.25)',
                      color: '#5A9BFF',
                    }}
                  >
                    <span>Guide GEO</span>
                    <span className="font-bold" style={{ color: '#1E6FFF' }}>5,99 €</span>
                  </a>
                  <a
                    href={STRIPE_URL}
                    className="btn-shine flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-medium"
                    style={{
                      background: 'rgba(30,111,255,0.1)',
                      border: '1px solid rgba(30,111,255,0.25)',
                      color: '#5A9BFF',
                    }}
                  >
                    <span>Audit GEO Express</span>
                    <span className="font-bold" style={{ color: '#1E6FFF' }}>14,99 €</span>
                  </a>
                  <a
                    href={STRIPE_URL}
                    className="btn-shine flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-medium"
                    style={{
                      background: 'rgba(167,139,250,0.08)',
                      border: '1px solid rgba(167,139,250,0.2)',
                      color: '#A78BFA',
                    }}
                  >
                    <span>GEO Monitor</span>
                    <span className="font-bold" style={{ color: '#A78BFA' }}>29,99 €/mois</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
