import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, Sparkles, Code2, Lightbulb, Users, Shield, Zap,
  Quote, Activity, TrendingUp, Truck, Leaf, GraduationCap,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AYAS Digital — Transformation numérique africaine" },
      {
        name: "description",
        content:
          "AYAS Digital accompagne les startups africaines en hypercroissance et les PME dans leur transformation numérique : architecture cloud, cybersécurité, équipe augmentée et innovation SaaS — avec des résultats mesurables.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero">
        <div className="absolute inset-0 grid-bg pointer-events-none" />
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px] animate-float" />
        <div className="absolute -bottom-40 -left-20 h-[400px] w-[400px] rounded-full bg-accent/20 blur-[120px] animate-float delay-300" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-28 pb-32 lg:pt-40 lg:pb-44">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/60 backdrop-blur text-xs text-muted-foreground animate-fade-up">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Transformation numérique africaine — Conseil, développement & innovation
            </span>

            <h1 className="mt-6 text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] animate-fade-up delay-100">
              Accélérez votre<br />
              <span className="text-gradient">passage à l'échelle</span>
            </h1>

            <p className="mt-6 text-lg text-muted-foreground max-w-2xl animate-fade-up delay-200">
              AYAS Digital accompagne les startups africaines en hypercroissance et les PME
              dans leur transformation numérique : architecture cloud, cybersécurité,
              équipe augmentée et innovation SaaS — avec rigueur et des résultats mesurables.
            </p>

            <div className="mt-10 flex flex-wrap gap-3 animate-fade-up delay-300">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium shadow-glow hover:shadow-elegant transition-all duration-300"
              >
                Démarrer un projet
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-border bg-card/40 backdrop-blur hover:bg-card transition-colors"
              >
                Découvrir nos services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="relative max-w-7xl mx-auto px-6 lg:px-10 py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-primary uppercase tracking-wider">Trois pôles, une vision</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
            Une approche complète,<br />de l'idée à la mise en production.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Link
              key={p.title}
              to={p.to}
              className="group relative p-8 rounded-2xl border border-border bg-card hover-lift overflow-hidden"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <p.icon className="h-8 w-8 text-primary" />
              <h3 className="mt-5 text-xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              <span className="mt-6 inline-flex items-center gap-1 text-sm text-primary">
                En savoir plus
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ILS NOUS FONT CONFIANCE */}
      <section className="border-y border-border bg-card/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
          <p className="text-center text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-10">
            Ils nous font confiance
          </p>
          <div className="flex flex-wrap justify-center items-center gap-5 md:gap-10">
            {clients.map((c) => (
              <div
                key={c}
                className="px-7 py-3 rounded-lg border border-border/50 bg-card/60 text-muted-foreground font-bold tracking-widest text-sm uppercase hover:text-foreground hover:border-primary/40 transition-all duration-300"
              >
                {c}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ANCRAGE SECTORIEL */}
      <section className="relative max-w-7xl mx-auto px-6 lg:px-10 py-24">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-medium text-primary uppercase tracking-wider">Ancrage sectoriel</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
            Une expertise <span className="text-gradient">multisectorielle</span>.
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
            Des compétences terrain dans les secteurs où scalabilité et conformité RGPD
            font la différence.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sectors.map((s) => (
            <div key={s.title} className="p-6 rounded-2xl border border-border bg-card hover-lift">
              <div className="h-11 w-11 rounded-xl bg-primary/10 grid place-items-center mb-4">
                <s.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* VALEURS */}
      <section className="relative bg-card/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-sm font-medium text-primary uppercase tracking-wider">Notre culture</p>
              <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
                Rigueur, transparence,<br />qualité.
              </h2>
              <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
                Une startup africaine n'a pas à arbitrer entre vitesse d'exécution et solidité
                technique. Notre équipe augmentée — du junior au senior — s'intègre à vos
                processus, respecte vos délais et livre un code maintenable avec un ROI mesurable.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {coreValues.map((v) => (
                <div key={v.title} className="p-6 rounded-xl border border-border bg-background/60 backdrop-blur">
                  <v.icon className="h-6 w-6 text-primary" />
                  <h4 className="mt-4 font-semibold">{v.title}</h4>
                  <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TÉMOIGNAGES */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
        <div className="text-center max-w-xl mx-auto mb-14">
          <p className="text-sm font-medium text-primary uppercase tracking-wider">Témoignages</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight">
            Ce que disent <span className="text-gradient">nos clients</span>.
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="relative p-8 rounded-2xl border border-border bg-card hover-lift flex flex-col"
            >
              <Quote className="h-6 w-6 text-primary/50 mb-4 flex-shrink-0" />
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">"{t.quote}"</p>
              <div className="mt-6 pt-6 border-t border-border flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/15 grid place-items-center text-primary font-bold text-sm flex-shrink-0">
                  {t.initials}
                </div>
                <div className="min-w-0">
                  <p className="font-medium text-sm truncate">{t.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{t.role}</p>
                </div>
                <span className="ml-auto flex-shrink-0 text-xs font-semibold text-primary border border-primary/30 px-2 py-1 rounded-full whitespace-nowrap">
                  {t.company}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card to-background p-12 md:p-16 text-center shadow-elegant">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[600px] rounded-full bg-primary/30 blur-[100px]" />
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              Prêt à <span className="text-gradient">accélérer</span> votre time-to-market ?
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Échangeons sur vos enjeux de scalabilité, de cybersécurité ou de développement —
              et construisons ensemble la prochaine étape.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium shadow-glow hover:shadow-elegant transition-all"
            >
              Nous contacter
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

const pillars = [
  {
    icon: Lightbulb,
    title: "Consulting & prestations",
    desc: "Infrastructure, cybersécurité, conformité RGPD : nous pensons la solidité technique comme un levier de croissance. Idéal pour les startups en hypercroissance qui refusent d'arbitrer entre vitesse et fiabilité.",
    to: "/services" as const,
  },
  {
    icon: Code2,
    title: "Développement & régie",
    desc: "Vous avez un projet défini ou une équipe à renforcer ? Nous déployons les bons profils — du junior au senior — en régie ou au forfait. Vos outils, vos délais, votre contrôle. Notre qualité.",
    to: "/services" as const,
  },
  {
    icon: Sparkles,
    title: "Innovation & SaaS",
    desc: "AYAS Digital construit ses propres produits : facturation, e-commerce cloud, edtech et outils métiers pour les PME africaines. Les meilleures ESN ont leurs propres produits. Nous construisons les nôtres.",
    to: "/innovation" as const,
  },
];

const clients = ["SODIPAS", "DOCSEN", "ZAID ACADEMY", "COMPTALINK"];

const sectors = [
  {
    icon: Activity,
    title: "Santé & Pharma",
    desc: "Systèmes de gestion patient, conformité RGPD sur données sensibles, outils métier clinique.",
  },
  {
    icon: TrendingUp,
    title: "Finance & Fintech",
    desc: "API bancaires, sécurité des transactions, conformité réglementaire et intégration de systèmes.",
  },
  {
    icon: Truck,
    title: "Transport & Logistique",
    desc: "Tracking temps réel, optimisation de flotte, portails client et automatisation opérationnelle.",
  },
  {
    icon: Zap,
    title: "Énergie",
    desc: "Monitoring IoT, tableaux de bord opérationnels, reporting ESG et supervision d'infrastructure.",
  },
  {
    icon: Leaf,
    title: "Agroalimentaire",
    desc: "Traçabilité produit, gestion supply chain, conformité export et digitalisation filière.",
  },
  {
    icon: GraduationCap,
    title: "EdTech",
    desc: "Plateformes d'apprentissage, LMS, outils communautaires — expertise issue de l'écosystème ETP4Africa.",
  },
];

const coreValues = [
  { icon: Shield, title: "Rigueur", desc: "Méthodologie éprouvée et exécution soignée à chaque étape du projet." },
  { icon: Users, title: "Transparence", desc: "Communication claire et reporting régulier tout au long du projet." },
  { icon: Zap, title: "Réactivité", desc: "Une équipe agile capable de mobiliser les bons profils rapidement." },
  { icon: Sparkles, title: "Qualité", desc: "Du code maintenable, testé et documenté — des livrables qui durent." },
];

const testimonials = [
  {
    quote:
      "Zaid Academy a réduit son temps de développement de 40% grâce à AYAS. L'équipe s'est intégrée naturellement à notre organisation et a livré bien au-delà de nos attentes initiales.",
    name: "Moussa K.",
    role: "Directeur Produit",
    company: "ZAID ACADEMY",
    initials: "MK",
  },
  {
    quote:
      "AYAS nous a accompagnés sur la sécurisation de notre architecture dès le démarrage. Un partenaire qui pense conformité RGPD et scalabilité comme des leviers, pas des contraintes.",
    name: "Fatou D.",
    role: "CTO",
    company: "DOCSEN",
    initials: "FD",
  },
  {
    quote:
      "Un vrai partenaire technique. Résultats mesurables, délais respectés, communication exemplaire. AYAS nous a permis de passer à l'échelle sans casse technique.",
    name: "Amadou S.",
    role: "Fondateur",
    company: "COMPTALINK",
    initials: "AS",
  },
];
