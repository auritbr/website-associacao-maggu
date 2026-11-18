import participeHero from "@/assets/participe/hero-participe.png";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CalendarDays,
  CircleDollarSign,
  GraduationCap,
  HandHeart,
  Handshake,
  Megaphone,
  Package,
  Sparkles,
  Wrench,
} from "lucide-react";
import { CompactFinalCTA } from "@/components/CompactFinalCTA";
import { HeroButton, PageHero, Section, SectionTitle } from "@/components/PageHero";
import { ArcThick, HatchedCircle, QuarterCircle } from "@/components/Shapes";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/participe")({
  head: () => ({
    meta: [
      { title: "Participe" },
      {
        name: "description",
        content:
          "Conheça formas de participar, colaborar, apoiar ou construir uma parceria com a Associação Maggu.",
      },
      { property: "og:title", content: "Participe | Associação Maggu" },
      {
        property: "og:description",
        content: "Há muitas formas de fazer parte do Ecossistema Maggu.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Participe,
});

const paths = [
  {
    title: "Atividades",
    text: "Veja o que está acontecendo e encontre uma ação para participar.",
    cta: "Ver Agenda",
    to: "/agenda",
    icon: CalendarDays,
    accent: "bg-brand-red",
    soft: "bg-brand-red/8",
  },
  {
    title: "Formação",
    text: "Conheça cursos, oficinas e percursos formativos.",
    cta: "Ver Formações",
    to: "/agenda",
    search: { categoria: "Formação" },
    icon: GraduationCap,
    accent: "bg-brand-gold",
    soft: "bg-brand-gold/12",
  },
  {
    title: "Colaboração",
    text: "Artistas, educadores, voluntários e outros colaboradores podem somar conhecimentos e experiências.",
    cta: "Quero colaborar",
    href: "#colaboracao",
    icon: Sparkles,
    accent: "bg-brand-cyan",
    soft: "bg-brand-cyan/10",
  },
  {
    title: "Parcerias",
    text: "Instituições, empresas e organizações podem construir ações, projetos e cooperações com a Associação.",
    cta: "Propor parceria",
    href: "#parcerias",
    icon: Handshake,
    accent: "bg-brand-orange",
    soft: "bg-brand-orange/10",
  },
  {
    title: "Apoio",
    text: "Contribuições, materiais, livros, equipamentos, serviços e outras formas de apoio ajudam a manter iniciativas em movimento.",
    cta: "Quero apoiar",
    href: "#apoie",
    icon: HandHeart,
    accent: "bg-brand-lime",
    soft: "bg-brand-lime/10",
  },
] as const;

const support = [
  {
    label: "Contribuição financeira",
    icon: CircleDollarSign,
    accent: "bg-brand-red/10",
    iconColor: "text-brand-red",
  },
  {
    label: "Materiais e equipamentos",
    icon: Package,
    accent: "bg-brand-cyan/10",
    iconColor: "text-brand-petrol",
  },
  { label: "Livros", icon: BookOpen, accent: "bg-brand-gold/15", iconColor: "text-brand-petrol" },
  { label: "Serviços", icon: Wrench, accent: "bg-brand-orange/10", iconColor: "text-brand-orange" },
  {
    label: "Parceria institucional",
    icon: Building2,
    accent: "bg-brand-lime/12",
    iconColor: "text-brand-petrol",
  },
  { label: "Patrocínio", icon: Megaphone, accent: "bg-brand-red/10", iconColor: "text-brand-red" },
];

const partnerships = ["Ações", "Formações", "Projetos", "Cooperações"];

function Participe() {
  return (
    <>
      <PageHero
        justifySubtitle
        eyebrow="Participe"
        title="Há muitas formas de fazer parte."
        subtitle="O Ecossistema Maggu é feito de encontros. Você pode participar de uma atividade, iniciar uma formação, colaborar com uma ação, compartilhar conhecimento, apoiar uma iniciativa ou construir uma parceria."
        image={participeHero}
        accent="gold"
        brush="#ED1C24"
        decoration="constellation"
      >
        <HeroButton newTab to="/agenda" tone="gold">
          Ver Agenda
        </HeroButton>
        <HeroButton to="#caminhos" tone="cyan">
          Conheça os caminhos
        </HeroButton>
      </PageHero>

      <Section id="caminhos" className="relative overflow-hidden bg-background">
        <HatchedCircle
          size={150}
          color="#08B9E6"
          className="pointer-events-none absolute -right-16 top-12 opacity-[0.09]"
        />
        <ArcThick
          color="#FFB400"
          className="pointer-events-none absolute -left-14 bottom-16 w-24 opacity-[0.13]"
          from={210}
          to={335}
        />
        <div className="container-x">
          <SectionTitle
            justifyText
            align="center"
            eyebrow="Escolha como participar"
            title="Encontre a forma que combina com você."
          />
          <div className="mx-auto grid max-w-5xl gap-3 md:grid-cols-2 lg:grid-cols-6">
            {paths.map((item, i) => {
              const Icon = item.icon;
              const linkClasses =
                "mt-4 inline-flex w-fit items-center gap-2 text-xs font-semibold text-brand-petrol transition group-hover:gap-3";
              return (
                <article
                  key={item.title}
                  className={`group relative flex min-h-48 flex-col overflow-hidden rounded-[12px] border border-brand-petrol/10 bg-brand-soft/35 p-4 shadow-[0_14px_30px_-30px_rgba(0,56,76,0.65)] transition duration-300 hover:-translate-y-1 hover:border-brand-cyan/30 hover:bg-background ${i < 3 ? "lg:col-span-2" : i === 3 ? "lg:col-span-3 lg:ml-16" : "lg:col-span-3 lg:mr-16"}`}
                >
                  <span
                    className={`absolute inset-x-0 top-0 h-0.5 ${item.accent}`}
                    aria-hidden="true"
                  />
                  {i % 3 === 0 && (
                    <span
                      className={`absolute left-0 top-7 h-8 w-0.5 rounded-r-full ${item.accent}`}
                      aria-hidden="true"
                    />
                  )}
                  {i % 3 === 1 && (
                    <span
                      className={`absolute right-0 top-0 size-14 rounded-bl-full ${item.soft}`}
                      aria-hidden="true"
                    />
                  )}
                  {i % 3 === 2 && (
                    <span
                      className={`absolute right-5 top-5 size-3 rotate-45 ${item.accent}`}
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={`inline-flex size-9 items-center justify-center rounded-full ${item.soft} text-brand-petrol`}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <h2 className="mt-3.5 text-lg font-bold text-brand-ink">{item.title}</h2>
                  <p className="text-justify mt-2 flex-1 text-[13px] leading-[1.55] text-brand-gray">
                    {item.text}
                  </p>
                  {"href" in item ? (
                    <a href={item.href} className={linkClasses}>
                      {item.cta}
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      target="_blank"
                      rel="noopener noreferrer"
                      to={item.to}
                      search={"search" in item ? item.search : {}}
                      className={linkClasses}
                    >
                      {item.cta}
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </Section>

      <Section id="apoie" className="overflow-hidden bg-brand-soft">
        <QuarterCircle
          corner="br"
          color="#ED1C24"
          className="pointer-events-none absolute -left-4 top-12 w-12 opacity-20"
        />
        <span
          className="pointer-events-none absolute right-9 top-12 hidden tracking-[0.45em] text-brand-cyan/25 md:block"
          aria-hidden="true"
        >
          •••••
        </span>
        <div className="container-x grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
          <div>
            <SectionTitle justifyText eyebrow="Apoie" title="Ajude a manter ideias em movimento." />
            <div className="space-y-4 leading-relaxed text-brand-gray">
              <p className="text-justify">
                Manter atividades culturais e comunitárias exige espaço, pessoas, materiais,
                equipamentos e continuidade.
              </p>
              <p className="text-justify">
                Apoiar a Associação Maggu é contribuir para que ações de cultura, educação, leitura,
                cinema, esporte, memória e sustentabilidade continuem alcançando pessoas e
                território.
              </p>
              <p className="text-justify">
                O apoio pode acontecer por meio de contribuição financeira, doação de materiais ou
                equipamentos, livros, prestação de serviços, parceria institucional ou patrocínio,
                conforme cada iniciativa.
              </p>
            </div>
            <Button
              asChild
              size="sm"
              className="mt-6 rounded-full bg-brand-petrol px-5 text-primary-foreground hover:bg-brand-red"
            >
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="/contato?assunto=Apoio a uma iniciativa"
              >
                Fale conosco para apoiar uma iniciativa
              </a>
            </Button>
          </div>

          <ul className="grid auto-rows-fr grid-cols-2 gap-3">
            {support.map(({ label, icon: Icon, accent, iconColor }, i) => (
              <li
                key={label}
                className="group relative flex min-h-28 flex-col justify-between overflow-hidden rounded-[12px] border border-brand-petrol/10 bg-background/85 p-4 shadow-[0_12px_26px_-26px_rgba(0,56,76,0.6)] transition hover:-translate-y-0.5 hover:border-brand-cyan/30"
              >
                <span className={`absolute inset-x-0 top-0 h-0.5 ${accent}`} aria-hidden="true" />
                {i % 2 === 0 ? (
                  <span
                    className={`absolute -right-4 -top-4 size-12 rounded-full ${accent}`}
                    aria-hidden="true"
                  />
                ) : (
                  <span
                    className={`absolute right-4 top-4 size-2 rotate-45 ${accent}`}
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`inline-flex size-9 items-center justify-center rounded-full ${accent} ${iconColor}`}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <p className="text-justify relative mt-4 max-w-[13rem] text-sm font-semibold leading-snug text-brand-ink">
                  {label}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="parcerias" className="relative overflow-hidden bg-background">
        <ArcThick
          color="#FFB400"
          className="pointer-events-none absolute -left-12 top-12 w-24 opacity-[0.16]"
          from={210}
          to={340}
        />
        <HatchedCircle
          size={82}
          color="#00384C"
          className="pointer-events-none absolute -right-8 bottom-9 opacity-[0.09]"
        />
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <SectionTitle
              justifyText
              align="center"
              eyebrow="Parcerias"
              title="Vamos construir juntos?"
            />
            <p className="text-justify mx-auto max-w-2xl leading-relaxed text-brand-gray">
              A Associação Maggu acredita em redes. Instituições públicas e privadas, organizações
              sociais, coletivos, empresas, artistas, educadores e profissionais podem construir
              conosco ações, formações, projetos, eventos, campanhas e outras formas de cooperação.
            </p>
          </div>
          <div className="relative mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-3 rounded-[16px] border border-brand-petrol/8 bg-brand-soft/35 p-3 md:grid-cols-4">
            <span
              className="pointer-events-none absolute -right-3 -top-3 size-7 rounded-full border-[5px] border-brand-cyan/20"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute -left-2 bottom-7 h-10 w-1 rounded-full bg-brand-red"
              aria-hidden="true"
            />
            {partnerships.map((item, i) => (
              <div
                key={item}
                className={`group relative flex min-h-28 flex-col justify-end overflow-hidden rounded-[11px] border border-brand-petrol/10 p-4 transition hover:-translate-y-0.5 ${i === 0 ? "bg-brand-petrol text-primary-foreground" : i === 3 ? "bg-brand-gold/15 text-brand-ink" : "bg-background/90 text-brand-ink"}`}
              >
                {i === 0 && (
                  <span
                    className="absolute -right-5 -top-5 size-16 rounded-full border-[8px] border-brand-cyan/20"
                    aria-hidden="true"
                  />
                )}
                {i === 1 && (
                  <span
                    className="absolute right-4 top-4 size-3 rotate-45 bg-brand-gold"
                    aria-hidden="true"
                  />
                )}
                {i === 2 && (
                  <span
                    className="absolute right-0 top-0 size-10 rounded-bl-full bg-brand-cyan/12"
                    aria-hidden="true"
                  />
                )}
                {i === 3 && (
                  <span
                    className="absolute right-4 top-4 h-px w-8 bg-brand-red/60"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${i === 0 ? "text-brand-gold" : "text-brand-gray/60"}`}
                >
                  0{i + 1}
                </span>
                <p className="text-justify mt-2 text-base font-bold">{item}</p>
              </div>
            ))}
          </div>
          <div className="mt-7 text-center">
            <Link
              target="_blank"
              rel="noopener noreferrer"
              to="/contato"
              search={{ assunto: "Parceria" }}
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-petrol underline-offset-4 transition hover:underline"
            >
              Propor parceria{" "}
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </Section>

      <Section id="colaboracao" className="overflow-hidden bg-brand-soft">
        <QuarterCircle
          corner="tr"
          color="#08B9E6"
          className="pointer-events-none absolute -right-7 top-0 w-20 opacity-[0.12]"
        />
        <ArcThick
          color="#FFB400"
          className="pointer-events-none absolute -left-12 bottom-0 w-24 opacity-[0.15]"
          from={205}
          to={325}
        />
        <div className="container-x">
          <div className="relative mx-auto grid max-w-4xl items-center gap-5 overflow-hidden rounded-[14px] border border-brand-petrol/10 bg-background/85 px-5 py-5 shadow-sm sm:px-6 md:grid-cols-[1fr_auto]">
            <span
              className="pointer-events-none absolute -right-5 -top-5 size-14 rounded-full border-[8px] border-brand-cyan/10"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute left-0 top-5 h-9 w-1 rounded-r-full bg-brand-red"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.22em] text-brand-red">
                Colaboração
              </p>
              <h2 className="mt-2 text-xl text-brand-ink md:text-2xl">
                Conhecimento também pode ser compartilhado.
              </h2>
              <p className="text-justify mt-2.5 max-w-2xl text-sm leading-relaxed text-brand-gray">
                Artistas, educadores, voluntários e outros profissionais podem colaborar com
                experiências, saberes e práticas em diferentes iniciativas da Associação.
              </p>
            </div>
            <Button
              asChild
              size="sm"
              className="rounded-full bg-brand-petrol px-5 text-primary-foreground hover:bg-brand-red"
            >
              <Link
                target="_blank"
                rel="noopener noreferrer"
                to="/contato"
                search={{ assunto: "Colaboração" }}
              >
                Quero colaborar
              </Link>
            </Button>
          </div>
          <div className="relative mx-auto mt-3 grid max-w-3xl items-center gap-4 overflow-hidden rounded-[12px] border border-brand-petrol/10 bg-background/65 px-5 py-4 md:grid-cols-[1fr_auto]">
            <span
              className="pointer-events-none absolute left-0 top-4 h-7 w-1 rounded-r-full bg-brand-gold"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute right-5 top-0 size-2 rotate-45 bg-brand-cyan"
              aria-hidden="true"
            />
            <div className="pl-1">
              <h2 className="text-lg text-brand-ink">Ainda não sabe qual caminho escolher?</h2>
              <p className="text-justify mt-1 text-sm text-brand-gray">
                Fale com a Associação Maggu e conte como gostaria de participar.
              </p>
            </div>
            <Button
              asChild
              size="sm"
              className="rounded-full bg-brand-red px-5 text-primary-foreground hover:bg-brand-gold hover:text-brand-petrol"
            >
              <Link target="_blank" rel="noopener noreferrer" to="/contato">
                Entre em contato
              </Link>
            </Button>
          </div>
        </div>
      </Section>

      <CompactFinalCTA
        newTab
        title="Toda participação começa por um primeiro encontro."
        text="Participe de uma atividade, construa uma parceria ou fale com a Associação Maggu."
        primary={{ label: "Propor parceria", href: "/contato?assunto=Parceria" }}
        secondary={{ label: "Ver Agenda", to: "/agenda" }}
        tertiary={{ label: "Entre em contato", to: "/contato" }}
        variant="home"
      />
    </>
  );
}
