import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Cloud, Receipt, ShoppingBag, Wrench, ArrowRight, GraduationCap, LayoutDashboard } from "lucide-react";

export const Route = createFileRoute("/innovation")({
  head: () => ({
    meta: [
      { title: "Innovation & SaaS — AYAS Digital" },
      {
        name: "description",
        content:
          "Produits SaaS et solutions cloud développés par AYAS Digital : facturation, e-commerce, edtech, outils métiers pour les PME africaines. Scalabilité, sécurité, time-to-market optimisé.",
      },
      { property: "og:title", content: "Innovation & SaaS — AYAS Digital" },
      {
        property: "og:description",
        content: "Notre laboratoire produit : SaaS internes, e-commerce cloud, edtech et outils métiers africains.",
      },
    ],
  }),
  component: InnovationPage,
});

const products = [
  {
    icon: Receipt,
    title: "Facturation",
    desc: "Outil de facturation moderne, conçu pour les PME et indépendants africains. Simple, rapide, conforme.",
    status: "En développement",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce cloud",
    desc: "Briques cloud prêtes à l'emploi pour bâtir des boutiques performantes et scalables sur le marché africain.",
    status: "En développement",
  },
  {
    icon: GraduationCap,
    title: "EdTech & LMS",
    desc: "Plateformes d'apprentissage, LMS et outils communautaires — expertise issue de l'écosystème ETP4Africa.",
    status: "En développement",
  },
  {
    icon: Wrench,
    title: "Outils métiers",
    desc: "Solutions sur mesure pour automatiser les processus internes des PME africaines et améliorer leur ROI.",
    status: "Sur mesure",
  },
  {
    icon: Cloud,
    title: "Infrastructure cloud",
    desc: "Services SaaS conçus pour la fiabilité, la cybersécurité et l'évolutivité — architecture microservices.",
    status: "En développement",
  },
  {
    icon: LayoutDashboard,
    title: "Tableaux de bord",
    desc: "Outils de reporting, monitoring et pilotage opérationnel pour les DSI et dirigeants de PME.",
    status: "Sur mesure",
  },
];

function InnovationPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute top-20 right-10 h-80 w-80 rounded-full bg-accent/30 blur-[120px] animate-float" />
        <div className="absolute bottom-0 -left-20 h-60 w-60 rounded-full bg-primary/20 blur-[100px] animate-float delay-300" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-28 lg:py-36">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/60 backdrop-blur text-xs text-muted-foreground animate-fade-up">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Pôle 04 — Innovation & SaaS
          </span>
          <h1 className="mt-6 text-5xl md:text-6xl font-bold tracking-tight max-w-3xl animate-fade-up delay-100">
            Notre <span className="text-gradient">laboratoire</span> produit.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl animate-fade-up delay-200">
            Parallèlement à nos missions client, AYAS Digital construit ses propres produits SaaS
            et solutions cloud — un axe stratégique long terme pour le marché africain.
          </p>
        </div>
      </section>

      {/* CONVICTION */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-4">
        <div className="p-8 md:p-12 rounded-3xl border border-primary/30 bg-gradient-to-br from-card to-background">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-primary uppercase tracking-wider mb-4">Notre conviction</p>
            <blockquote className="text-xl md:text-2xl font-semibold leading-relaxed">
              "Les meilleures ESN du monde ont aussi leurs propres produits.{" "}
              <span className="text-gradient">Nous construisons les nôtres.</span>"
            </blockquote>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Outils SaaS de facturation, solutions e-commerce cloud, plateformes edtech, outils
              métiers sur mesure : AYAS Digital développe un portefeuille de produits pensés pour
              les PME et startups africaines — avec la même exigence de scalabilité, de cybersécurité
              et de time-to-market que nous appliquons chez nos clients.
            </p>
          </div>
        </div>
      </section>

      {/* PRODUITS */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="max-w-xl mb-12">
          <p className="text-sm font-medium text-primary uppercase tracking-wider">Nos produits</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight">
            En construction, <span className="text-gradient">en permanence</span>.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Un portefeuille en cours de développement — avec une exigence forte sur l'expérience
            utilisateur, la sécurité et la scalabilité.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <div key={p.title} className="p-8 rounded-2xl border border-border bg-card hover-lift flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div className="h-11 w-11 rounded-xl bg-primary/10 grid place-items-center">
                  <p.icon className="h-5 w-5 text-primary" />
                </div>
                <span className="text-xs text-muted-foreground border border-border px-2 py-1 rounded-full">
                  {p.status}
                </span>
              </div>
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WIREFRAME PLACEHOLDER */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-16">
        <div className="rounded-3xl border border-border overflow-hidden bg-card">
          <div className="border-b border-border px-6 py-4 flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="h-3 w-3 rounded-full bg-red-500/50" />
              <div className="h-3 w-3 rounded-full bg-yellow-500/50" />
              <div className="h-3 w-3 rounded-full bg-green-500/50" />
            </div>
            <div className="flex-1 h-6 rounded-md bg-background/60 border border-border/50 mx-4" />
            <span className="text-xs text-muted-foreground">Aperçu — Interface facturation AYAS</span>
          </div>
          <div className="p-8 md:p-12 grid md:grid-cols-3 gap-6">
            <div className="md:col-span-1 space-y-3">
              {["Tableau de bord", "Factures", "Clients", "Produits", "Rapports"].map((item) => (
                <div
                  key={item}
                  className="h-10 rounded-lg bg-background/60 border border-border/40 flex items-center px-4"
                >
                  <div className="h-2 w-2 rounded-full bg-primary/40 mr-3" />
                  <span className="text-xs text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
            <div className="md:col-span-2 space-y-4">
              <div className="h-32 rounded-xl bg-background/60 border border-border/40 flex items-center justify-center">
                <span className="text-xs text-muted-foreground">Graphique d'activité mensuelle</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {["Chiffre d'affaires", "Factures émises", "En attente"].map((m) => (
                  <div
                    key={m}
                    className="h-20 rounded-xl bg-background/60 border border-border/40 flex items-center justify-center p-3"
                  >
                    <span className="text-xs text-muted-foreground text-center">{m}</span>
                  </div>
                ))}
              </div>
              <div className="h-24 rounded-xl bg-background/60 border border-border/40 flex items-center justify-center">
                <span className="text-xs text-muted-foreground">Liste des dernières factures</span>
              </div>
            </div>
          </div>
          <div className="border-t border-border px-6 py-3 text-center">
            <p className="text-xs text-muted-foreground">Maquette non contractuelle — Interface en cours de conception</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-border p-12 md:p-16 bg-gradient-to-br from-card via-background to-card">
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div className="relative grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Une vision <span className="text-gradient">long terme</span>.
              </h2>
              <p className="mt-4 text-muted-foreground">
                Le pôle Innovation construit le portefeuille de produits d'AYAS Digital,
                avec une exigence forte sur l'expérience utilisateur, la cybersécurité et
                la scalabilité. Vous voulez participer à l'aventure ?
              </p>
            </div>
            <div className="flex lg:justify-end">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium shadow-glow"
              >
                Devenir partenaire
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
