import Link from "next/link";

const STRIPE_URL = "https://buy.stripe.com/9B6dRab9G7uTayS64zeOd2N";

const stats = [
  { value: "×30", label: "Trafic IA en 2 ans", suffix: "" },
  { value: "+805%", label: "Croissance trafic ChatGPT", suffix: "" },
  { value: "4,4×", label: "Taux de conversion IA vs SEO", suffix: "" },
  { value: "3", label: "Sources citées par les IA (vs 10 Google)", suffix: "" },
];

const pillars = [
  { num: "01", title: "Contenu sourcé et structuré", desc: "Les IA privilégient les contenus qui citent leurs sources et sont organisés clairement. Titres, sous-titres, données chiffrées, références : chaque élément compte." },
  { num: "02", title: "Autorité et mentions de marque", desc: "Plus votre marque est mentionnée sur le web, plus les IA vous font confiance. Les mentions de marque ont un impact supérieur aux backlinks traditionnels." },
  { num: "03", title: "Expertise et fraîcheur", desc: "Les IA favorisent les contenus récents et experts. Un article de plus de 3 mois perd en visibilité. Publiez régulièrement, montrez votre expertise." },
  { num: "04", title: "Excellence technique", desc: "Balisage structuré (Schema.org), fichier llms.txt, temps de chargement rapide : les fondations techniques permettent aux IA de comprendre votre site." },
  { num: "05", title: "Alignement intentionnel", desc: "Les IA répondent à des questions, pas à des mots-clés. Votre contenu doit répondre directement aux vraies questions de vos clients." },
  { num: "06", title: "Accessibilité Agent", desc: "Notre différenciateur. Votre site doit être lisible non seulement par les humains, mais aussi par les agents IA qui parcourent le web." },
];

const sectors = [
  "Immobilier", "Services habitat", "Finance & Assurance",
  "Santé", "Hôtellerie & Tourisme", "Mobilité & Auto",
  "Commerce", "Conseil & Juridique", "Créatifs",
];

export default function Home() {
  return (
    <div style={{ background: '#080C18', minHeight: '100vh' }}>
      {/* Hero Section */}
      <section className="relative overflow-hidden grid-bg" style={{ paddingTop: '6rem', paddingBottom: '8rem' }}>
        {/* Orbs */}
        <div
          className="orb orb-1"
          style={{
            width: '600px', height: '600px',
            background: 'radial-gradient(circle, rgba(30,111,255,0.18) 0%, transparent 70%)',
            top: '-200px', left: '-100px',
          }}
        />
        <div
          className="orb orb-2"
          style={{
            width: '500px', height: '500px',
            background: 'radial-gradient(circle, rgba(0,207,255,0.12) 0%, transparent 70%)',
            bottom: '-100px', right: '-50px',
          }}
        />

        <div className="relative max-w-5xl mx-auto px-6 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 text-xs font-medium"
            style={{ background: 'rgba(30,111,255,0.12)', border: '1px solid rgba(30,111,255,0.3)', color: '#5A9BFF' }}>
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#1E6FFF' }} />
            Le SEO a évolué. Le GEO est là.
          </div>

          {/* Headline */}
          <h1
            className="font-bold leading-tight mb-6 mx-auto"
            style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 'clamp(2.2rem, 5vw, 4rem)',
              maxWidth: '820px',
              color: '#F0EDE8',
            }}
          >
            Si l'IA ne parle pas de vous,{' '}
            <span className="gradient-text">vos futurs clients ne vous trouveront pas</span>
          </h1>

          {/* Subheadline */}
          <p className="text-base md:text-lg leading-relaxed mb-10 mx-auto"
            style={{ color: '#8A8FA8', maxWidth: '640px' }}>
            Le trafic issu de l'IA a été multiplié par 30 en deux ans. 60 % des recherches ne génèrent plus aucun clic.
            Vos clients posent leurs questions à ChatGPT, Perplexity et Gemini —{' '}
            <span style={{ color: '#F0EDE8' }}>et ces IA ne citent que 2 à 7 sources par réponse.</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <a
              href={STRIPE_URL}
              className="btn-shine inline-flex items-center gap-2 font-semibold px-7 py-3.5 rounded-xl text-white transition-all duration-200"
              style={{
                fontFamily: 'DM Sans, sans-serif',
                background: 'linear-gradient(135deg, #1E6FFF, #0052CC)',
                boxShadow: '0 8px 32px rgba(30,111,255,0.3)',
                fontSize: '0.95rem',
              }}
            >
              Obtenir le Guide GEO — 5,99 €
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a
              href={STRIPE_URL}
              className="inline-flex items-center gap-2 font-medium px-7 py-3.5 rounded-xl transition-all duration-200"
              style={{
                fontFamily: 'DM Sans, sans-serif',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.12)',
                color: '#F0EDE8',
                fontSize: '0.95rem',
              }}
            >
              Lancer mon Audit GEO — 14,99 €
            </a>
          </div>

          {/* Trust line */}
          <p className="text-xs" style={{ color: '#8A8FA8' }}>
            Paiement sécurisé · Accès immédiat · Satisfait ou remboursé
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ padding: '4rem 0', borderTop: '1px solid #1A2040', borderBottom: '1px solid #1A2040' }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center stat-appear">
                <p
                  className="font-bold mb-1"
                  style={{ fontFamily: 'Syne, sans-serif', fontSize: '2.2rem', color: '#1E6FFF' }}
                >
                  {stat.value}
                </p>
                <p className="text-xs leading-snug" style={{ color: '#8A8FA8' }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem section */}
      <section style={{ padding: '6rem 0' }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#1E6FFF' }}>
                Le monde a changé
              </p>
              <h2 className="font-bold mb-6 leading-tight"
                style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', color: '#F0EDE8' }}>
                Le SEO ne meurt pas.<br />
                <span className="gradient-text">Mais il ne suffit plus.</span>
              </h2>
              <p className="text-sm leading-relaxed mb-6" style={{ color: '#8A8FA8' }}>
                Vos clients ne tapent plus des mots-clés. Ils posent des questions complètes à des intelligences artificielles — et attendent une réponse directe, pas une liste de dix liens bleus.
              </p>
              <p className="text-sm leading-relaxed" style={{ color: '#8A8FA8' }}>
                Le Generative Engine Optimization (GEO), c'est l'art d'optimiser votre présence pour que les IA vous citent, vous recommandent et vous mettent en avant.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { icon: "🔍", title: "2 à 7 sources citées", desc: "par les LLM contre 10 sur Google. La compétition est 3× plus féroce." },
                { icon: "📈", title: "Trafic LLM convertit 4,4× mieux", desc: "que le trafic organique. Les visiteurs IA sont déjà convaincus." },
                { icon: "🏷️", title: "Mentions > Backlinks", desc: "La corrélation entre mentions de marque et visibilité IA (0.334) dépasse celle des backlinks (0.255)." },
                { icon: "🚀", title: "+805 % de trafic ChatGPT", desc: "vers les sites web en un an. Ce flux ne fait que commencer." },
              ].map((item) => (
                <div
                  key={item.title}
                  className="card-glow p-4 rounded-xl"
                  style={{ background: '#0D1325' }}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-xl">{item.icon}</span>
                    <div>
                      <p className="text-sm font-semibold mb-1" style={{ color: '#F0EDE8', fontFamily: 'Syne, sans-serif' }}>
                        {item.title}
                      </p>
                      <p className="text-xs leading-relaxed" style={{ color: '#8A8FA8' }}>{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section style={{ padding: '6rem 0', background: '#0D1325' }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#1E6FFF' }}>
              Trois offres
            </p>
            <h2 className="font-bold mb-4"
              style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', color: '#F0EDE8' }}>
              Pour passer à l'action
            </h2>
            <p className="text-sm" style={{ color: '#8A8FA8' }}>
              Du premier pas à la surveillance continue — à chaque étape son outil.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {
                tag: "Démarrer",
                name: "Guide GEO",
                price: "5,99 €",
                desc: "Comprenez le GEO en 30 minutes. Format humain (PDF) + format agent IA (YAML).",
                features: ["Lecture de 30 minutes", "Format PDF + YAML", "Déclinaisons sectorielles"],
                featured: false,
              },
              {
                tag: "Recommandé",
                name: "Audit GEO Express",
                price: "14,99 €",
                desc: "Votre diagnostic complet : score GEO, recommandations prioritaires, benchmark concurrents.",
                features: ["Score de visibilité GEO", "5–10 recommandations prioritaires", "Benchmark concurrents", "Projection d'impact à 6 mois"],
                featured: true,
              },
              {
                tag: "Croissance",
                name: "GEO Monitor",
                price: "29,99 €/mois",
                desc: "Suivez votre visibilité IA mois après mois avec alertes et recommandations continues.",
                features: ["Dashboard mensuel", "Alertes concurrents", "1 recommandation/mois", "Communauté privée"],
                featured: false,
              },
            ].map((product) => (
              <div
                key={product.name}
                className={`relative rounded-2xl p-6 flex flex-col ${product.featured ? 'featured-card' : 'card-glow'}`}
                style={product.featured ? {} : { background: '#080C18' }}
              >
                {product.featured && (
                  <div className="featured-badge absolute -top-3 left-1/2 -translate-x-1/2 text-white text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    Recommandé
                  </div>
                )}
                <div
                  className="text-xs font-semibold uppercase tracking-widest mb-4"
                  style={{ color: product.featured ? '#00CFFF' : '#1E6FFF' }}
                >
                  {product.tag}
                </div>
                <h3 className="font-bold mb-1" style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.2rem', color: '#F0EDE8' }}>
                  {product.name}
                </h3>
                <p className="font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.6rem', color: '#1E6FFF' }}>
                  {product.price}
                </p>
                <p className="text-xs leading-relaxed mb-6" style={{ color: '#8A8FA8' }}>{product.desc}</p>
                <ul className="space-y-2 mb-8 flex-1">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs" style={{ color: '#8A8FA8' }}>
                      <svg className="w-3.5 h-3.5 flex-shrink-0" style={{ color: '#1E6FFF' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={STRIPE_URL}
                  className="btn-shine inline-flex items-center justify-center gap-2 text-sm font-semibold py-3 rounded-xl transition-all duration-200"
                  style={product.featured ? {
                    background: 'linear-gradient(135deg, #1E6FFF, #0052CC)',
                    color: 'white',
                    boxShadow: '0 8px 24px rgba(30,111,255,0.3)',
                    fontFamily: 'DM Sans, sans-serif',
                  } : {
                    background: 'rgba(30,111,255,0.1)',
                    border: '1px solid rgba(30,111,255,0.3)',
                    color: '#5A9BFF',
                    fontFamily: 'DM Sans, sans-serif',
                  }}
                >
                  Commencer
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/offres"
              className="text-sm font-medium transition-colors"
              style={{ color: '#5A9BFF' }}
            >
              Voir le détail complet des offres →
            </Link>
          </div>
        </div>
      </section>

      {/* 6 Pillars */}
      <section style={{ padding: '6rem 0' }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#1E6FFF' }}>
              Méthodologie
            </p>
            <h2 className="font-bold mb-4"
              style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', color: '#F0EDE8' }}>
              Les 6 piliers du GEO
            </h2>
            <p className="text-sm max-w-xl mx-auto" style={{ color: '#8A8FA8' }}>
              Pour que les IA vous citent, votre site doit exceller sur six dimensions. Notre méthodologie couvre chacune d'entre elles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((pillar) => (
              <div
                key={pillar.num}
                className="card-glow p-6 rounded-2xl"
                style={{ background: '#0D1325' }}
              >
                <div className="pillar-number mb-3">{pillar.num}</div>
                <h3 className="font-bold mb-2 text-base" style={{ fontFamily: 'Syne, sans-serif', color: '#F0EDE8' }}>
                  {pillar.title}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: '#8A8FA8' }}>{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section style={{ padding: '4rem 0', background: '#0D1325' }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#1E6FFF' }}>
              Secteurs
            </p>
            <h2 className="font-bold mb-4"
              style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', color: '#F0EDE8' }}>
              Des solutions adaptées à votre secteur
            </h2>
          </div>

          <div className="flex flex-wrap gap-3 justify-center">
            {sectors.map((sector) => (
              <span
                key={sector}
                className="sector-chip px-4 py-2 rounded-full text-sm"
                style={{ color: '#8A8FA8', cursor: 'default' }}
              >
                {sector}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Urgency / CTA Final */}
      <section style={{ padding: '6rem 0' }}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div
            className="relative overflow-hidden rounded-3xl p-12"
            style={{
              background: 'linear-gradient(135deg, rgba(30,111,255,0.12), rgba(0,207,255,0.06))',
              border: '1px solid rgba(30,111,255,0.25)',
            }}
          >
            <div
              className="orb"
              style={{
                width: '400px', height: '400px',
                background: 'radial-gradient(circle, rgba(30,111,255,0.12) 0%, transparent 70%)',
                top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#1E6FFF' }}>
                La fenêtre se ferme
              </p>
              <h2 className="font-bold mb-4"
                style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', color: '#F0EDE8' }}>
                Votre visibilité IA commence ici
              </h2>
              <p className="text-sm leading-relaxed mb-8 mx-auto" style={{ color: '#8A8FA8', maxWidth: '480px' }}>
                Aujourd'hui, la plupart de vos concurrents n'ont pas encore entendu parler du GEO. C'est votre avantage. Demain, les premières places seront prises.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={STRIPE_URL}
                  className="btn-shine inline-flex items-center gap-2 font-semibold px-8 py-4 rounded-xl text-white"
                  style={{
                    fontFamily: 'DM Sans, sans-serif',
                    background: 'linear-gradient(135deg, #1E6FFF, #0052CC)',
                    boxShadow: '0 8px 32px rgba(30,111,255,0.35)',
                  }}
                >
                  Obtenir le Guide GEO — 5,99 €
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
                <a
                  href={STRIPE_URL}
                  className="inline-flex items-center gap-2 font-medium px-8 py-4 rounded-xl transition-all"
                  style={{
                    fontFamily: 'DM Sans, sans-serif',
                    border: '1px solid rgba(255,255,255,0.15)',
                    color: '#F0EDE8',
                    background: 'rgba(255,255,255,0.04)',
                  }}
                >
                  Audit GEO Express — 14,99 €
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
