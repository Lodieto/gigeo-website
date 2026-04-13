import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Offres — GIGEO",
  description: "Guide GEO 5,99 €, Audit GEO Express 14,99 €, GEO Monitor 29,99 €/mois. Choisissez l'offre qui correspond à votre étape.",
};

const STRIPE_URL = "https://buy.stripe.com/9B6dRab9G7uTayS64zeOd2N";

export default function OffresPage() {
  return (
    <div style={{ background: '#080C18', minHeight: '100vh' }}>
      {/* Header */}
      <section className="relative overflow-hidden grid-bg" style={{ padding: '5rem 0 4rem' }}>
        <div
          className="orb orb-1"
          style={{
            width: '500px', height: '500px',
            background: 'radial-gradient(circle, rgba(30,111,255,0.15) 0%, transparent 70%)',
            top: '-200px', right: '-100px',
          }}
        />
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#1E6FFF' }}>
            Nos offres
          </p>
          <h1 className="font-bold mb-4 leading-tight"
            style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#F0EDE8' }}>
            Du premier pas à la visibilité continue
          </h1>
          <p className="text-base max-w-2xl mx-auto" style={{ color: '#8A8FA8' }}>
            Trois offres pour chaque étape de votre parcours GEO.
            Commencez par le Guide pour comprendre, auditez votre situation actuelle,
            puis suivez votre progression mois après mois.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section style={{ padding: '4rem 0' }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Guide GEO */}
            <div className="card-glow rounded-2xl p-8 flex flex-col" style={{ background: '#0D1325' }}>
              <div className="mb-6">
                <span
                  className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
                  style={{ background: 'rgba(30,111,255,0.1)', color: '#5A9BFF', border: '1px solid rgba(30,111,255,0.2)' }}
                >
                  Démarrer
                </span>
              </div>
              <h2 className="font-bold mb-1" style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.5rem', color: '#F0EDE8' }}>
                Guide GEO
              </h2>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="font-bold" style={{ fontFamily: 'Syne, sans-serif', fontSize: '2.5rem', color: '#1E6FFF' }}>5,99 €</span>
                <span className="text-sm" style={{ color: '#8A8FA8' }}>paiement unique</span>
              </div>
              <p className="text-sm leading-relaxed mb-8" style={{ color: '#8A8FA8' }}>
                Comprenez le GEO en 30 minutes. Tout ce que vous devez savoir sur la visibilité IA, dans un format conçu pour agir vite.
              </p>

              <ul className="space-y-3 mb-8 flex-1">
                {[
                  "Format humain (PDF) : lecture claire et structurée",
                  "Format agent IA (YAML) : donnez ce fichier à votre assistant IA",
                  "Déclinaisons sectorielles : immobilier, santé, finance…",
                  "Exemples concrets par secteur",
                  "Accès immédiat après paiement",
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm" style={{ color: '#8A8FA8' }}>
                    <svg className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#1E6FFF' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={STRIPE_URL}
                className="btn-shine inline-flex items-center justify-center gap-2 text-sm font-semibold py-3.5 rounded-xl transition-all duration-200"
                style={{
                  background: 'rgba(30,111,255,0.1)',
                  border: '1px solid rgba(30,111,255,0.3)',
                  color: '#5A9BFF',
                  fontFamily: 'DM Sans, sans-serif',
                }}
              >
                Obtenir le Guide GEO
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>

            {/* Audit GEO Express — Featured */}
            <div
              className="relative rounded-2xl p-8 flex flex-col featured-card"
              style={{ transform: 'translateY(-8px)' }}
            >
              <div
                className="featured-badge absolute -top-4 left-1/2 -translate-x-1/2 text-white text-xs font-bold px-4 py-1.5 rounded-full whitespace-nowrap"
              >
                ⭐ Recommandé
              </div>
              <div className="mb-6">
                <span
                  className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
                  style={{ background: 'rgba(0,207,255,0.1)', color: '#00CFFF', border: '1px solid rgba(0,207,255,0.25)' }}
                >
                  Audit
                </span>
              </div>
              <h2 className="font-bold mb-1" style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.5rem', color: '#F0EDE8' }}>
                Audit GEO Express
              </h2>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="font-bold" style={{ fontFamily: 'Syne, sans-serif', fontSize: '2.5rem', color: '#00CFFF' }}>14,99 €</span>
                <span className="text-sm" style={{ color: '#8A8FA8' }}>paiement unique</span>
              </div>
              <p className="text-sm leading-relaxed mb-8" style={{ color: '#8A8FA8' }}>
                Votre diagnostic de visibilité IA en quelques minutes. Entrez votre URL, recevez votre analyse complète.
              </p>

              <ul className="space-y-3 mb-8 flex-1">
                {[
                  "Score GEO : votre note de visibilité IA",
                  "5 à 10 recommandations prioritaires concrètes",
                  "Benchmark concurrents : voyez où vous en êtes",
                  "Projection d'impact à 6 mois",
                  "Analyse 100 % automatisée",
                  "Résultats en minutes, pas en semaines",
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm" style={{ color: '#8A8FA8' }}>
                    <svg className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#00CFFF' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={STRIPE_URL}
                className="btn-shine inline-flex items-center justify-center gap-2 text-sm font-semibold py-3.5 rounded-xl transition-all duration-200 text-white"
                style={{
                  background: 'linear-gradient(135deg, #1E6FFF, #0052CC)',
                  boxShadow: '0 8px 24px rgba(30,111,255,0.35)',
                  fontFamily: 'DM Sans, sans-serif',
                }}
              >
                Lancer mon Audit GEO
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>

            {/* GEO Monitor */}
            <div className="card-glow rounded-2xl p-8 flex flex-col" style={{ background: '#0D1325' }}>
              <div className="mb-6">
                <span
                  className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
                  style={{ background: 'rgba(167,139,250,0.1)', color: '#A78BFA', border: '1px solid rgba(167,139,250,0.2)' }}
                >
                  Abonnement
                </span>
              </div>
              <h2 className="font-bold mb-1" style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.5rem', color: '#F0EDE8' }}>
                GEO Monitor
              </h2>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="font-bold" style={{ fontFamily: 'Syne, sans-serif', fontSize: '2.5rem', color: '#A78BFA' }}>29,99 €</span>
                <span className="text-sm" style={{ color: '#8A8FA8' }}>/mois</span>
              </div>
              <p className="text-sm leading-relaxed mb-8" style={{ color: '#8A8FA8' }}>
                Suivez votre visibilité IA mois après mois. Le GEO n'est pas un one-shot — restez devant.
              </p>

              <ul className="space-y-3 mb-8 flex-1">
                {[
                  "Dashboard mensuel de vos citations IA",
                  "Alertes concurrents en temps réel",
                  "1 recommandation d'optimisation par mois",
                  "Suivi ChatGPT, Perplexity, Gemini",
                  "Communauté privée d'entrepreneurs GEO",
                  "Résiliation à tout moment",
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm" style={{ color: '#8A8FA8' }}>
                    <svg className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#A78BFA' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={STRIPE_URL}
                className="btn-shine inline-flex items-center justify-center gap-2 text-sm font-semibold py-3.5 rounded-xl transition-all duration-200"
                style={{
                  background: 'rgba(167,139,250,0.1)',
                  border: '1px solid rgba(167,139,250,0.3)',
                  color: '#A78BFA',
                  fontFamily: 'DM Sans, sans-serif',
                }}
              >
                S'abonner à GEO Monitor
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '6rem 0' }}>
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-bold mb-2" style={{ fontFamily: 'Syne, sans-serif', fontSize: '2rem', color: '#F0EDE8' }}>
              Questions fréquentes
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "C'est quoi exactement le GEO ?",
                a: "Le Generative Engine Optimization (GEO) est l'optimisation de votre présence en ligne pour que les IA génératives (ChatGPT, Gemini, Perplexity) vous citent dans leurs réponses. C'est le nouveau SEO — mais avec 3 fois moins de places disponibles.",
              },
              {
                q: "Par où commencer si je ne connais pas le GEO ?",
                a: "Commencez par le Guide GEO à 5,99 €. En 30 minutes de lecture, vous comprendrez les fondamentaux et saurez exactement quoi faire. Si vous voulez un diagnostic précis de votre situation, optez pour l'Audit GEO Express à 14,99 €.",
              },
              {
                q: "À qui s'adressent ces offres ?",
                a: "À toute TPE, PME ou ETI française qui veut rester visible à l'ère de l'IA. Prioritairement aux secteurs où la recherche vocale et textuelle via IA est forte : immobilier, services, finance, santé, hôtellerie.",
              },
              {
                q: "Est-ce que je peux résilier le GEO Monitor ?",
                a: "Oui, à tout moment, sans préavis ni pénalité. Le GEO Monitor est un abonnement mensuel flexible.",
              },
            ].map((item) => (
              <div
                key={item.q}
                className="card-glow p-6 rounded-xl"
                style={{ background: '#0D1325' }}
              >
                <h3 className="font-semibold mb-3" style={{ fontFamily: 'Syne, sans-serif', color: '#F0EDE8' }}>
                  {item.q}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#8A8FA8' }}>{item.a}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-sm mb-4" style={{ color: '#8A8FA8' }}>
              Vous avez d'autres questions ?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-medium"
              style={{ color: '#5A9BFF' }}
            >
              Nous contacter →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
