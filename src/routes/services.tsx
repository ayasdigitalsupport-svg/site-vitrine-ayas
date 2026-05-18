import { createFileRoute, Link } from "@tanstack/react-router";
import { Lightbulb, Code2, Users, ArrowRight, Check, Sparkles } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — AYAS Digital" },
      {
        name: "description",
        content:
          "Consulting, développement web/mobile/cloud et régie technique. AYAS Digital accompagne les startups africaines en hypercroissance et les DSI sur l'architecture, la cybersécurité et la scalabilité.",
      },
      { property: "og:title", content: "Services — AYAS Digital" },
      {
        property: "og:description",
        content:
          "Conseil, développement et équipe augmentée : trois manières de collaborer avec AYAS Digital pour accélérer votre transformation numérique.",
      },
    ],
  }),
  component: ServicesPage,
});

const services = [
  {
    icon: Lightbulb,
    title: "Consulting & prestations de services",
    intro:
      "Les startups africaines avancent vite. Souvent trop vite pour leur propre infrastructure technique. Une ambition qui se heurte aux mêmes défis que toutes les jeunes pousses tech en hypercroissance : sécuriser une stack qui évolue chaque semaine, tenir la conformité sur des données sensibles, préparer un passage à l'échelle sans casse technique.",
    conviction:
      "Notre conviction : une startup africaine n'a pas à arbitrer entre vitesse d'exécution et solidité technique. Elle a besoin d'un partenaire qui pense l'infrastructure, la cybersécurité et la conformité comme des leviers de croissance.",
    items: [
      "Sécurisation de l'architecture dès le MVP",
      "Infrastructure solide qui suit la traction",
      "Conformité données & exigences sectorielles (RGPD)",
      "Anticipation des risques cyber et des microservices",
      "Cadrage fonctionnel et technique",
      "Accompagnement stratégique avant et pendant le développement",
    ],
  },
  {
    icon: Code2,
    title: "Développement & régie",
    intro:
      "Vous avez un projet défini, une équipe interne à renforcer, ou un chantier tech à livrer ? Nous déployons les bons profils — du junior au senior — directement dans votre environnement de travail, en mode régie ou au forfait.",
    conviction:
      "Nos consultants s'intègrent à vos équipes, adoptent vos outils, respectent vos délais. Vous gardez le contrôle. Nous livrons la qualité.",
    items: [
      "Applications web modernes (React, TypeScript, cloud-native)",
      "Applications mobile multi-plateformes",
      "Architectures cloud & microservices",
      "Régie technique : profils juniors à seniors",
      "Squads tech dédiées ou équipe augmentée",
      "Engagement sur la qualité et les délais",
    ],
  },
  {
    icon: Users,
    title: "Mode régie & équipes augmentées",
    intro:
      "Renforcez ponctuellement vos équipes ou confiez-nous l'intégralité d'un projet. Un modèle flexible pensé pour les entreprises qui veulent maximiser leur time-to-market sans compromis sur la rigueur.",
    conviction:
      "Vous gardez le pilotage. Nous apportons les profils, la méthode et la capacité à monter en charge rapidement selon votre traction.",
    items: [
      "Profils qualifiés et disponibles rapidement",
      "Contribution ponctuelle ou réalisation complète",
      "Engagement sur la qualité et le suivi",
      "Réseau élargi adapté à chaque besoin",
      "ROI mesurable et reporting transparent",
      "Onboarding rapide dans votre environnement",
    ],
  },
];

function ServicesPage() {
  return (
    <>
      <section className="relative bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute top-20 -right-20 h-80 w-80 rounded-full bg-primary/20 blur-[120px] animate-float" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-28 lg:py-36">
          <p className="text-sm font-medium text-primary uppercase tracking-wider animate-fade-up">Services</p>
          <h1 className="mt-3 text-5xl md:text-6xl font-bold tracking-tight max-w-3xl animate-fade-up delay-100">
            Trois <span className="text-gradient">manières</span> de collaborer.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl animate-fade-up delay-200">
            Des prestations modulables, conçues pour s'adapter à la maturité numérique
            et aux contraintes de scalabilité de votre organisation — startup en hypercroissance
            ou PME établie.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 space-y-8">
        {services.map((s, i) => (
          <div
            key={s.title}
            className="group p-8 md:p-12 rounded-3xl border border-border bg-card hover-lift"
          >
            <div className="grid md:grid-cols-3 gap-10">
              <div className="md:col-span-1">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <s.icon className="h-6 w-6" />
                </span>
                <h2 className="mt-5 text-2xl md:text-3xl font-semibold">{s.title}</h2>
                <p className="mt-3 text-muted-foreground text-sm leading-relaxed">{s.intro}</p>
                <p className="mt-4 text-sm leading-relaxed border-l-2 border-primary/50 pl-4 text-foreground/80 italic">
                  {s.conviction}
                </p>
                <p className="mt-6 text-xs uppercase tracking-wider text-muted-foreground">
                  Pôle 0{i + 1}
                </p>
              </div>
              <ul className="md:col-span-2 grid sm:grid-cols-2 gap-3 content-start">
                {s.items.map((it) => (
                  <li
                    key={it}
                    className="flex items-start gap-3 p-4 rounded-xl bg-background/60 border border-border/60"
                  >
                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}

        {/* Innovation teaser */}
        <div className="group p-8 md:p-12 rounded-3xl border border-primary/30 bg-gradient-to-br from-card to-background hover-lift">
          <div className="flex flex-col md:flex-row md:items-center gap-8">
            <div className="flex-1">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-5">
                <Sparkles className="h-6 w-6" />
              </span>
              <h2 className="text-2xl md:text-3xl font-semibold">Innovation & SaaS</h2>
              <p className="mt-3 text-muted-foreground text-sm leading-relaxed max-w-xl">
                Parallèlement à nos missions client, AYAS DIGITAL construit ses propres produits :
                outils SaaS de facturation, solutions e-commerce cloud, solutions edtech, outils
                métiers sur mesure pour les PME africaines.
              </p>
              <p className="mt-4 text-sm leading-relaxed border-l-2 border-primary/50 pl-4 text-foreground/80 italic max-w-xl">
                Notre conviction simple : les meilleures ESN du monde ont aussi leurs propres produits.
                Nous construisons les nôtres.
              </p>
              <p className="mt-6 text-xs uppercase tracking-wider text-muted-foreground">Pôle 04</p>
            </div>
            <Link
              to="/innovation"
              className="group/btn inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium shadow-glow hover:shadow-elegant transition-all self-start md:self-center whitespace-nowrap"
            >
              Voir nos produits
              <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="pt-10 text-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium shadow-glow hover:shadow-elegant transition-all"
          >
            Discutons de votre projet
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
