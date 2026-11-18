import teamHero from "@/assets/equipe/hero-equipe.png";
import { createFileRoute } from "@tanstack/react-router";
import { CompactFinalCTA } from "@/components/CompactFinalCTA";
import { HeroButton, PageHero, Section } from "@/components/PageHero";
import { HatchedCircle, ArcThick, Triangle } from "@/components/Shapes";
import { team } from "@/data/site";

export const Route = createFileRoute("/equipe")({
  head: () => ({
    meta: [
      { title: "Nossa Equipe" },
      {
        name: "description",
        content: "Conheça as pessoas que constroem a Associação Sócio Cultural Maggu.",
      },
      { property: "og:title", content: "Nossa Equipe — Associação Maggu" },
      { property: "og:description", content: "As pessoas por trás do nosso trabalho." },
      { property: "og:url", content: "/equipe" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/equipe" }],
  }),
  component: Equipe,
});

const palette = ["#08B9E6", "#FFB400", "#ED1C24", "#FF7A00", "#B8DC4B", "#00384C"];

const teamGroups = [
  {
    title: "Diretoria",
    description: "Gestão administrativa e institucional da Associação.",
    roles: ["Diretor Geral", "Diretora Administrativo-Financeira"],
  },
  {
    title: "Conselho Fiscal",
    description: "Fiscalização e acompanhamento da gestão institucional.",
    roles: ["Conselheiro Fiscal"],
  },
  {
    title: "Criação e produção",
    description: "Design, teatro, audiovisual e produção cultural das iniciativas.",
    roles: ["Designer", "Produtor Cultural", "Teatro e Audiovisual"],
  },
] as const;

const orderedTeam = teamGroups.flatMap((group) =>
  team.filter((member) => (group.roles as readonly string[]).includes(member.role)),
);

function Equipe() {
  return (
    <>
      <PageHero
        justifySubtitle
        title="Nossa Equipe"
        eyebrow="Time"
        subtitle="Um time multidisciplinar que sustenta a formação, a criação e a circulação cultural."
        image={teamHero}
        accent="cyan"
        brush="#FFB400"
        compact
        decoration="quarters"
      >
        <div className="flex flex-wrap gap-3">
          <HeroButton newTab to="/quem-somos" tone="petrol">
            Conheça a Associação
          </HeroButton>
          <HeroButton newTab to="/transparencia" tone="red">
            Ver Transparência
          </HeroButton>
        </div>
      </PageHero>

      <section className="relative overflow-hidden bg-white py-14 md:py-20">
        <div className="container-x">
          <div className="relative mx-auto max-w-[860px] text-center">
            <span
              className="pointer-events-none absolute -left-10 top-10 hidden h-10 w-10 rounded-full border border-brand-red/35 md:block"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute -left-5 top-5 hidden h-10 w-10 rounded-full border border-brand-cyan/45 md:block"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute -right-8 bottom-8 hidden h-1.5 w-12 rounded-full bg-brand-gold/80 md:block"
              aria-hidden="true"
            />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-red">
              Equipe
            </p>
            <h2 className="mt-3 text-[1.75rem] leading-tight text-brand-ink md:text-[2.25rem]">
              Quem faz a Maggu acontecer
            </h2>
            <div className="mx-auto mt-5 flex w-fit items-end gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-brand-cyan" />
              <span className="h-3 w-3 rounded-full bg-brand-red" />
              <span className="h-2 w-2 rounded-full bg-brand-gold" />
            </div>
            <div className="mt-7 space-y-5 text-[15px] leading-[1.75] text-brand-gray md:text-base md:leading-[1.8]">
              <p>
                Por trás de cada projeto, oficina, apresentação e ação comunitária existe uma equipe
                comprometida com a transformação social por meio da arte, da cultura, da educação e
                do cuidado.
              </p>
              <p>
                Nossa atuação reúne pessoas com diferentes experiências, conhecimentos e formas de
                contribuir, que trabalham de maneira integrada na criação, organização e realização
                das iniciativas da Associação. Da gestão institucional aos processos formativos,
                artísticos e comunitários, cada pessoa participa da construção de um trabalho
                coletivo conectado ao território e às pessoas que fazem parte dele.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Section className="bg-white overflow-hidden">
        <div className="container-x">
          <div className="space-y-14 md:space-y-16">
            {teamGroups.map((group, groupIndex) => {
              const members = orderedTeam
                .map((member, index) => ({ member, index }))
                .filter(({ member }) => (group.roles as readonly string[]).includes(member.role));

              if (members.length === 0) return null;

              return (
                <section key={group.title} aria-labelledby={`team-group-${groupIndex}`}>
                  <div className="mb-7 flex items-end justify-between gap-5 border-b border-brand-petrol/10 pb-5 md:mb-8">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-red">
                        Equipe
                      </p>
                      <h2
                        id={`team-group-${groupIndex}`}
                        className="mt-1.5 text-[1.5rem] leading-tight text-brand-ink md:text-[1.8rem]"
                      >
                        {group.title}
                      </h2>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-brand-gray">
                        {group.description}
                      </p>
                    </div>
                    <div className="hidden shrink-0 items-center gap-2 sm:flex" aria-hidden="true">
                      <span className="h-px w-9 bg-brand-petrol/25" />
                      <span className="size-3 rounded-full border-2 border-brand-cyan" />
                      <span className="size-2 rotate-45 bg-brand-gold" />
                      <span className="h-4 w-2 rounded-r-full border-y-2 border-r-2 border-brand-red" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {members.map(({ member: m, index: i }) => {
                      const color = palette[i % palette.length];
                      const textColor =
                        color === "#FFB400" || color === "#B8DC4B" ? "#00384C" : "#ffffff";
                      return (
                        <article
                          key={m.name}
                          className="group relative overflow-hidden aspect-[4/5] rounded-2xl"
                          style={{ backgroundColor: color, color: textColor }}
                        >
                          {i % 3 === 0 && (
                            <ArcThick
                              color={i % 2 ? "#FFB400" : "#08B9E6"}
                              className="absolute -top-4 -right-4 w-24 opacity-80 z-10"
                              from={200}
                              to={340}
                            />
                          )}
                          {color === "#FFB400" ? (
                            <Triangle
                              color="#ED1C24"
                              size={54}
                              className="absolute top-4 right-4 z-10"
                              rotate={20}
                            />
                          ) : (
                            i % 3 === 1 && (
                              <HatchedCircle
                                size={90}
                                color={i % 2 ? "#FFB400" : "#FFFFFF"}
                                className="absolute -bottom-6 -left-6 opacity-30 z-10"
                              />
                            )
                          )}
                          {i % 3 === 2 && color !== "#ED1C24" && (
                            <Triangle
                              color={i % 2 ? "#FFB400" : "#ED1C24"}
                              size={54}
                              className="absolute top-4 right-4 z-10"
                              rotate={20}
                            />
                          )}

                          {m.image ? (
                            <img
                              src={m.image}
                              alt={m.name}
                              loading="lazy"
                              className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
                              style={{ filter: "brightness(1.05) saturate(1.02)" }}
                            />
                          ) : (
                            <div
                              className="absolute inset-0 flex items-center justify-center pb-16"
                              aria-hidden="true"
                            >
                              <span className="text-6xl font-bold opacity-70">AS</span>
                            </div>
                          )}
                          {/* subtle color wash */}
                          <div
                            className="absolute inset-0 pointer-events-none"
                            style={{ backgroundColor: color, opacity: 0.18 }}
                          />
                          {/* bottom gradient only */}
                          <div
                            className="absolute inset-x-0 bottom-0 p-4 z-10"
                            style={{
                              background: `linear-gradient(to top, ${color} 0%, ${color}D9 45%, transparent 100%)`,
                              paddingTop: "3rem",
                            }}
                          >
                            <h3
                              style={{
                                fontSize: "clamp(1rem, 1.3vw, 1.15rem)",
                                lineHeight: 1.2,
                                fontWeight: 700,
                                color: textColor,
                              }}
                            >
                              {m.name}
                            </h3>
                            <p className="text-xs opacity-95 mt-1">{m.role}</p>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </Section>

      <CompactFinalCTA
        newTab
        title="Um trabalho coletivo que continua em movimento."
        text="Conheça melhor a Associação, acompanhe nossos projetos ou entre em contato para saber mais sobre a atuação da Maggu."
        primary={{ label: "Conheça a Associação", to: "/quem-somos" }}
        secondary={{ label: "Entre em Contato", to: "/contato" }}
        variant="team"
      />
    </>
  );
}
