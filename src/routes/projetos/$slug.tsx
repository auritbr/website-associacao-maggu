import radioMagguHero from "@/assets/radio-maggu/hero-radio-maggu.png";
import laboratorioHero from "@/assets/laboratorio/hero-laboratorio.png";
import memoriaHero from "@/assets/memoria/hero-memoria.png";
import esporteHero from "@/assets/esporte/hero-esporte.png";
import infanciarHero from "@/assets/infanciar/hero-infanciar.png";
import jardimLiterarioHero from "@/assets/jardim-literario/hero-jardim-literario.png";
import cineclubeHero from "@/assets/cineclube/hero-cineclube.png";
import boraFazerTeatroHero from "@/assets/bora-fazer-teatro/hero-bora-fazer-teatro.png";
import { VideoPreview } from "@/components/VideoPreview";
import teatroEscolaHero from "@/assets/teatro-escola-maggu/hero-teatro-escola.png";
import teatroEscolaProject from "@/assets/teatro-escola-maggu/projeto.png";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useEffect, useState } from "react";
import { getProjectGallery } from "@/lib/projectGallerySanity";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CompactFinalCTA } from "@/components/CompactFinalCTA";
import { PageHero, Section } from "@/components/PageHero";
import { ArcThick, DiamondsCluster, HatchedCircle, Triangle } from "@/components/Shapes";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/site";

const projectHeroImages: Record<string, string> = {
  "teatro-escola-maggu": teatroEscolaHero,
  "bora-fazer-teatro": boraFazerTeatroHero,
  "cineclube-teatro-maggu": cineclubeHero,
  "jardim-literario-maggu": jardimLiterarioHero,
  infanciar: infanciarHero,
  "esporte-na-comunidade": esporteHero,
  "em-memoria-de-mim": memoriaHero,
  "educativa-radio-web-maggu": radioMagguHero,
  "laboratorio-de-arte-sustentavel": laboratorioHero,
};

export const Route = createFileRoute("/projetos/$slug")({
  loader: async ({ params }) => {
    const project = projects.find((item) => item.slug === params.slug);
    if (!project) throw notFound();
    return { project, gallery: await getProjectGallery(project.slug) };
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project;
    return {
      meta: [
        { title: project ? `${project.name}` : "Projeto não encontrado" },
        {
          name: "description",
          content: project?.short ?? "Conheça os projetos da Associação Maggu.",
        },
        { property: "og:title", content: project?.title ?? "Projeto" },
        {
          property: "og:description",
          content: project?.short ?? "Conheça os projetos da Associação Maggu.",
        },
        { property: "og:type", content: "website" },
        ...(project
          ? [
              { property: "og:image" as const, content: project.image },
              { name: "twitter:image" as const, content: project.image },
            ]
          : []),
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: project ? [{ rel: "canonical", href: `/projetos/${project.slug}` }] : [],
    };
  },
  component: ProjectDetail,
  notFoundComponent: ProjectNotFound,
});

function ProjectDetail() {
  const { project, gallery } = Route.useLoaderData();
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const photos = gallery.media.filter((media) => media.type === "foto");
  const activePhoto = photoIndex === null ? null : photos[photoIndex];
  const movePhoto = (direction: number) =>
    setPhotoIndex((current) =>
      current === null ? null : (current + direction + photos.length) % photos.length,
    );
  useEffect(() => {
    setPhotoIndex(null);
  }, [project.slug]);
  const isTeatroEscola = project.slug === "teatro-escola-maggu";
  const openLinksInNewTab =
    isTeatroEscola ||
    [
      "bora-fazer-teatro",
      "cineclube-teatro-maggu",
      "jardim-literario-maggu",
      "infanciar",
      "esporte-na-comunidade",
      "em-memoria-de-mim",
      "educativa-radio-web-maggu",
      "laboratorio-de-arte-sustentavel",
    ].includes(project.slug);
  const justifyText = openLinksInNewTab;
  const statements = project.description
    .split(". ")
    .map((item) => item.replace(/\.$/, ""))
    .filter(Boolean);
  const cardTitles = ["A proposta", "Como acontece", "Conexões do projeto"];
  const perspectiveStyles = [
    {
      accent: "bg-brand-cyan",
      marker: "bg-brand-cyan/18 text-brand-petrol",
      shape: "border-brand-cyan/35",
    },
    {
      accent: "bg-brand-gold",
      marker: "bg-brand-gold/20 text-brand-petrol",
      shape: "border-brand-gold/45",
    },
    {
      accent: "bg-brand-red",
      marker: "bg-brand-red/10 text-brand-red",
      shape: "border-brand-red/25",
    },
  ] as const;

  return (
    <main className="overflow-hidden bg-background">
      <PageHero
        justifySubtitle={justifyText}
        title={project.title}
        eyebrow={project.category}
        subtitle={project.short}
        image={projectHeroImages[project.slug] ?? project.image}
        variant="detail"
        accent="cyan"
        brush="#FFB400"
      >
        <div className="flex flex-wrap gap-3">
          {project.ctas.slice(0, 2).map((cta, index) => (
            <Button
              key={cta.label}
              asChild
              size="sm"
              variant="outline"
              className={`rounded-full border px-5 font-semibold shadow-sm backdrop-blur-md ${index === 0 ? "border-primary-foreground/20 bg-brand-red/85 text-primary-foreground hover:bg-brand-red hover:text-primary-foreground" : "border-brand-petrol/15 bg-brand-gold/90 text-brand-petrol hover:bg-brand-gold hover:text-brand-petrol"}`}
            >
              <Link
                to={cta.to}
                target={openLinksInNewTab ? "_blank" : undefined}
                rel={openLinksInNewTab ? "noopener noreferrer" : undefined}
              >
                {cta.label}
              </Link>
            </Button>
          ))}
        </div>
      </PageHero>

      <Section className="relative overflow-hidden bg-background py-14 md:py-20">
        <Triangle
          color="#FFB400"
          size={36}
          className="pointer-events-none absolute left-[6%] top-14 hidden opacity-55 md:block"
          rotate={18}
        />
        <div className="container-x grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,.7fr)] lg:gap-16">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-red">
              Sobre o projeto
            </p>
            <h2
              className="mt-3 text-brand-ink"
              style={{
                fontSize: "clamp(1.75rem, 2.7vw, 2.65rem)",
                lineHeight: 1.15,
                fontWeight: 700,
              }}
            >
              {project.name}
            </h2>
            <p
              className={`mt-5 text-[15px] leading-[1.8] text-brand-gray md:text-base ${justifyText ? "text-justify" : ""}`}
            >
              {project.description}
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-[390px]">
            <div className="aspect-[4/3] overflow-hidden rounded-xl bg-brand-soft">
              <img
                src={isTeatroEscola ? teatroEscolaProject : project.image}
                alt={`Atividade do projeto ${project.name}`}
                className="h-full w-full object-cover"
              />
            </div>
            <ArcThick
              color="#08B9E6"
              className="pointer-events-none absolute -bottom-7 -right-6 w-24 opacity-75"
              from={195}
              to={325}
            />
            <DiamondsCluster
              color="#ED1C24"
              size={35}
              className="pointer-events-none absolute -left-3 -top-4 opacity-75"
            />
          </div>
        </div>
      </Section>

      <section
        className="relative overflow-hidden bg-brand-soft/45 py-14 md:py-20"
        aria-labelledby="project-aspects-title"
      >
        <HatchedCircle
          size={112}
          color="#08B9E6"
          className="pointer-events-none absolute -right-12 top-12 opacity-10"
        />
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-red">
              Em perspectiva
            </p>
            <h2
              id="project-aspects-title"
              className="mt-3 text-brand-ink"
              style={{
                fontSize: "clamp(1.7rem, 2.5vw, 2.4rem)",
                lineHeight: 1.15,
                fontWeight: 700,
              }}
            >
              Um projeto, diferentes dimensões
            </h2>
          </div>
          <div className="mx-auto mt-9 grid max-w-5xl gap-4 md:grid-cols-3 md:gap-5">
            {cardTitles.map((title, index) => (
              <article
                key={title}
                className="group relative flex min-h-[190px] flex-col overflow-hidden rounded-2xl border border-brand-petrol/10 bg-white/90 p-6 shadow-[0_16px_34px_-32px_rgba(0,56,76,0.4)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_38px_-30px_rgba(0,56,76,0.45)]"
              >
                <span
                  className={`pointer-events-none absolute -right-8 -bottom-8 size-24 rounded-full opacity-[0.07] ${perspectiveStyles[index].accent}`}
                  aria-hidden="true"
                />
                <div className="relative flex items-center gap-2.5">
                  <span
                    className={`inline-flex size-6 items-center justify-center rounded-full text-[10px] font-bold ${perspectiveStyles[index].marker}`}
                  >
                    {index + 1}
                  </span>
                  <span
                    className={`h-px w-6 rounded-full ${perspectiveStyles[index].accent} opacity-60`}
                    aria-hidden="true"
                  />
                </div>
                <div className="relative mt-5">
                  <h3 className="text-[1.05rem] font-semibold leading-snug text-brand-ink">
                    {title}
                  </h3>
                  <p
                    className={`mt-2.5 text-[13.5px] leading-relaxed text-brand-gray ${justifyText ? "text-justify" : ""}`}
                  >
                    {statements[index] ? `${statements[index]}.` : project.short}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <Button
            asChild
            variant="ghost"
            className="mx-auto mt-8 flex w-fit rounded-full text-brand-petrol hover:bg-brand-soft hover:text-brand-red"
          >
            <Link
              to="/projetos"
              target={openLinksInNewTab ? "_blank" : undefined}
              rel={openLinksInNewTab ? "noopener noreferrer" : undefined}
            >
              Conheça outras iniciativas <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>

      <section
        className="relative overflow-hidden bg-background pb-12 pt-14 md:pb-16 md:pt-20"
        aria-labelledby="project-gallery-title"
      >
        <ArcThick
          color="#08B9E6"
          className="pointer-events-none absolute -left-10 top-20 hidden w-24 opacity-20 md:block"
          from={205}
          to={335}
        />
        <HatchedCircle
          size={94}
          color="#FFB400"
          className="pointer-events-none absolute -right-8 bottom-10 opacity-15"
        />
        <span
          className="pointer-events-none absolute right-[9%] top-16 hidden size-3 rotate-45 bg-brand-red/75 md:block"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-16 left-[7%] hidden h-px w-16 bg-brand-gold md:block"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-14 left-[calc(7%+4rem)] hidden size-2 rounded-full bg-brand-red/70 md:block"
          aria-hidden="true"
        />
        <div className="container-x relative">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-red">
              Galeria
            </p>
            <h2
              id="project-gallery-title"
              className="mt-3 text-brand-ink"
              style={{
                fontSize: "clamp(1.7rem, 2.5vw, 2.4rem)",
                lineHeight: 1.15,
                fontWeight: 700,
              }}
            >
              Imagens que aproximam da experiência
            </h2>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
            {gallery.media.map((media, index) => (
              <figure
                key={media.key}
                className="aspect-[4/3] overflow-hidden rounded-xl bg-brand-soft shadow-[0_14px_30px_-28px_rgba(0,56,76,0.55)]"
              >
                {media.type === "foto" ? (
                  <button
                    type="button"
                    onClick={() =>
                      setPhotoIndex(photos.findIndex((photo) => photo.key === media.key))
                    }
                    aria-label={`Ampliar foto: ${media.alt ?? `${project.name} — registro ${index + 1}`}`}
                    className="block h-full w-full cursor-zoom-in focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-brand-cyan"
                  >
                    <img
                      src={media.url}
                      alt={media.alt ?? `${project.name} — registro ${index + 1}`}
                      style={{ objectPosition: media.position }}
                      className="h-full w-full object-cover transition duration-500 hover:scale-[1.025]"
                      loading="lazy"
                    />
                  </button>
                ) : (
                  <VideoPreview
                    src={media.url}
                    aria-label={`${project.name} — vídeo ${index + 1}`}
                    className="h-full w-full object-contain"
                  />
                )}
              </figure>
            ))}
            {gallery.status !== "published" && (
              <p
                role={gallery.status === "unavailable" ? "status" : undefined}
                className="text-sm leading-relaxed text-brand-gray sm:col-span-2 lg:col-span-3"
              >
                {gallery.status === "unavailable"
                  ? "A galeria está temporariamente indisponível. Tente novamente mais tarde."
                  : "Os registros deste projeto serão disponibilizados após a publicação da galeria."}
              </p>
            )}
          </div>
        </div>
      </section>

      <DialogPrimitive.Root
        open={Boolean(activePhoto)}
        onOpenChange={(open) => {
          if (!open) setPhotoIndex(null);
        }}
      >
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/95" />
          <DialogPrimitive.Content
            aria-describedby={undefined}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 outline-none"
            onClick={(event) => {
              if (event.target === event.currentTarget) setPhotoIndex(null);
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                movePhoto(-1);
              }
              if (event.key === "ArrowRight") {
                event.preventDefault();
                movePhoto(1);
              }
            }}
          >
            <DialogPrimitive.Title className="sr-only">
              Visualização de fotos de {project.name}
            </DialogPrimitive.Title>
            <DialogPrimitive.Close
              aria-label="Fechar"
              className="absolute right-4 top-4 z-10 text-3xl text-white"
            >
              ✕
            </DialogPrimitive.Close>
            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Anterior"
                  onClick={() => movePhoto(-1)}
                  className="absolute left-4 z-10 text-4xl text-white md:left-8"
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label="Próxima"
                  onClick={() => movePhoto(1)}
                  className="absolute right-4 z-10 text-4xl text-white md:right-8"
                >
                  ›
                </button>
              </>
            )}
            {activePhoto && (
              <figure className="w-full max-w-6xl">
                <img
                  src={activePhoto.url.replace("w=1200", "w=2000")}
                  alt={activePhoto.alt ?? `${project.name} — registro ${(photoIndex ?? 0) + 1}`}
                  className="max-h-[80vh] w-full rounded-2xl object-contain"
                />
                <figcaption className="mt-3 text-center text-sm text-white/80">
                  {activePhoto.alt && <span className="mb-1 block">{activePhoto.alt}</span>}
                  {project.name} — {(photoIndex ?? 0) + 1} de {photos.length}
                </figcaption>
              </figure>
            )}
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>

      <CompactFinalCTA
        newTab={openLinksInNewTab}
        title={`${project.name} faz parte de uma atuação que continua em movimento.`}
        text="Acompanhe a programação da Maggu ou entre em contato para saber mais sobre esta iniciativa."
        primary={{ label: "Conheça os Projetos", to: "/projetos" }}
        secondary={{ label: "Entre em Contato", to: "/contato" }}
        variant="projects"
      />
    </main>
  );
}

function ProjectNotFound() {
  return (
    <div className="container-x py-32 text-center">
      <h1 className="text-3xl text-brand-ink">Projeto não encontrado</h1>
      <Link
        to="/projetos"
        className="mt-6 inline-flex rounded-full bg-brand-red px-5 py-3 font-semibold text-primary-foreground"
      >
        Ver projetos
      </Link>
    </div>
  );
}
