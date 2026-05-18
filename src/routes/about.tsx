import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Users, Lightbulb, Zap } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "À propos — AYAS Digital" },
      {
        name: "description",
        content:
          "AYAS Digital : née de la conviction que la transformation numérique africaine mérite des partenaires techniques de premier plan. Découvrez notre histoire, nos fondateurs et notre lien avec l'écosystème ETP4Africa.",
      },
      { property: "og:title", content: "À propos — AYAS Digital" },
      { property: "og:description", content: "Notre histoire, notre culture et notre organisation." },
    ],
  }),
  component: AboutPage,
});

const stats = [
  { value: "3", label: "pôles complémentaires" },
  { value: "100%", label: "engagement qualité" },
  { value: "Jr → Sr", label: "tous niveaux d'expertise" },
];

const timeline = [
  {
    year: "2022",
    title: "La conviction fondatrice",
    desc: "AYAS Digital naît d'un constat simple : les entreprises africaines méritent des partenaires techniques capables de penser scalabilité, cybersécurité et conformité comme des leviers de croissance — pas comme des freins.",
  },
  {
    year: "2023",
    title: "Premiers clients & ancrage sectoriel",
    desc: "L'équipe accompagne ses premiers clients — SODIPAS, DOCSEN, ZAID ACADEMY — et forge une expertise multisectorielle (santé, edtech, finance, logistique) au contact des réalités du terrain africain.",
  },
  {
    year: "2024",
    title: "Lancement du pôle Innovation",
    desc: "AYAS ouvre un pôle dédié à la construction de produits SaaS internes : facturation, e-commerce cloud, outils edtech. La conviction : les meilleures ESN ont leurs propres produits.",
  },
  {
    year: "2025",
    title: "Expansion & écosystème ETP4Africa",
    desc: "Partenariat renforcé avec l'écosystème ETP4Africa pour la formation tech en Afrique. AYAS consolide son positionnement comme partenaire technique de référence pour les startups en hypercroissance.",
  },
];

const founders = [
  {
    initials: "ID",
    name: "Ibrahima DIALLO",
    role: "CEO & Co-fondateur",
    bio: "Entrepreneur tech avec une vision claire : bâtir une ESN africaine de référence, capable d'accompagner les entreprises du continent sur les enjeux les plus complexes de la transformation numérique.",
  },
  {
    initials: "TS",
    name: "Thierno Segnane",
    role: "CTO & Co-fondateur",
    bio: "Architecte logiciel passionné par la scalabilité et la cybersécurité. Convaincu que les meilleures infrastructures techniques sont celles qui permettent aux équipes d'aller vite sans jamais sacrifier la solidité.",
  },
];

function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute top-20 -right-20 h-80 w-80 rounded-full bg-accent/20 blur-[120px] animate-float" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-28 lg:py-36">
          <p className="text-sm font-medium text-primary uppercase tracking-wider animate-fade-up">À propos</p>
          <h1 className="mt-3 text-5xl md:text-6xl font-bold tracking-tight max-w-3xl animate-fade-up delay-100">
            Une structure pensée pour <span className="text-gradient">durer</span>.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl animate-fade-up delay-200">
            AYAS Digital est née de la conviction que la transformation numérique africaine mérite
            des partenaires techniques capables de penser scalabilité et conformité comme des
            leviers de croissance — pas comme des contraintes.
          </p>
        </div>
      </section>

      {/* STATS */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid md:grid-cols-3 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="p-8 rounded-2xl border border-border bg-card text-center">
              <div className="text-5xl font-bold text-gradient">{s.value}</div>
              <p className="mt-3 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        {/* NOTRE HISTOIRE */}
        <div className="mt-24">
          <div className="max-w-xl mb-12">
            <p className="text-sm font-medium text-primary uppercase tracking-wider">Notre histoire</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight">
              De la conviction à <span className="text-gradient">l'impact</span>.
            </h2>
          </div>

          <div className="relative space-y-0">
            <div className="absolute left-[18px] top-2 bottom-2 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent hidden md:block" />
            {timeline.map((t) => (
              <div key={t.year} className="relative flex gap-8 pb-10 last:pb-0">
                <div className="flex-shrink-0 flex flex-col items-center">
                  <div className="h-9 w-9 rounded-full border-2 border-primary bg-card grid place-items-center z-10">
                    <div className="h-2.5 w-2.5 rounded-full bg-primary" />
                  </div>
                </div>
                <div className="pb-2">
                  <span className="text-xs font-bold text-primary uppercase tracking-widest">{t.year}</span>
                  <h3 className="mt-1 text-lg font-semibold">{t.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-2xl">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* NOS FONDATEURS */}
        <div className="mt-24">
          <div className="max-w-xl mb-12">
            <p className="text-sm font-medium text-primary uppercase tracking-wider">Les fondateurs</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight">
              Les visages derrière <span className="text-gradient">AYAS</span>.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {founders.map((f) => (
              <div key={f.name} className="p-8 rounded-2xl border border-border bg-card hover-lift flex gap-6 items-start">
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/20 grid place-items-center text-primary font-bold text-xl flex-shrink-0 border border-primary/20">
                  {f.initials}
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{f.name}</h3>
                  <p className="text-sm text-primary font-medium mt-0.5">{f.role}</p>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ORGANISATION & CULTURE */}
        <div className="mt-20 grid lg:grid-cols-2 gap-6">
          <div className="p-10 rounded-3xl border border-border bg-card">
            <Users className="h-6 w-6 text-primary mb-4" />
            <h2 className="text-2xl font-semibold">Notre organisation</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              AYAS Digital s'appuie sur une équipe cœur restreinte et un réseau élargi de
              profils qualifiés. Cette organisation hybride nous permet de constituer la
              bonne équipe augmentée pour chaque projet, sans surdimensionnement ni rigidité.
              Du junior au senior, nous mobilisons les bons profils au bon moment.
            </p>
          </div>
          <div className="p-10 rounded-3xl border border-border bg-card">
            <Lightbulb className="h-6 w-6 text-primary mb-4" />
            <h2 className="text-2xl font-semibold">Notre culture</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Trois valeurs guident notre travail au quotidien :
              <span className="text-foreground font-medium"> rigueur</span> dans la conception et l'exécution,
              <span className="text-foreground font-medium"> transparence</span> dans la communication et le reporting,
              <span className="text-foreground font-medium"> qualité</span> dans les livrables.
              Des résultats mesurables, pas des promesses.
            </p>
          </div>
        </div>

        {/* ETP4AFRICA */}
        <div className="mt-6 p-10 rounded-3xl border border-primary/30 bg-gradient-to-br from-card to-background">
          <Zap className="h-6 w-6 text-primary mb-4" />
          <h2 className="text-2xl font-semibold">Lien avec l'écosystème ETP4Africa</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed max-w-3xl">
            AYAS Digital est profondément ancrée dans l'écosystème ETP4Africa — un réseau
            dédié à la formation et à l'émergence de talents tech africains. Ce lien nourrit
            notre conviction : la transformation numérique africaine se construit avec des
            compétences locales, formées, certifiées et engagées dans l'excellence.
          </p>
        </div>

        <div className="mt-20 text-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium shadow-glow"
          >
            Travailler avec nous
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
