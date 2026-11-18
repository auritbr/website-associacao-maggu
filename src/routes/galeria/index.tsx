import { youtubeThumbnail } from "@/lib/youtubeThumbnail";

import galeriaHero from "@/assets/galeria/hero-galeria.png";

import { createFileRoute } from "@tanstack/react-router";

import { useEffect, useMemo, useState, type TouchEvent } from "react";

import { ArrowUpRight, Headphones, Play } from "lucide-react";

import { PageHero, Section } from "@/components/PageHero";

import { BrushStroke, HatchedCircle, Triangle } from "@/components/Shapes";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

import { getGaleriaAlbums, type GaleriaAlbum } from "@/lib/galeriaSanity";

import { getPodcastVideos, type PodcastVideo } from "@/lib/podcastVideoSanity";

// ------------------------------------
// ROTA
// ------------------------------------

export const Route = createFileRoute("/galeria/")({
  loader: async () => {
    const [albums, podcastVideos] = await Promise.all([getGaleriaAlbums(), getPodcastVideos()]);

    return {
      albums,
      podcastVideos,
    };
  },

  head: () => ({
    meta: [
      {
        title: "Galeria",
      },
      {
        name: "description",
        content:
          "Fotografias, podcasts e vídeos das oficinas, apresentações e encontros da Associação Sócio Cultural Maggu.",
      },
      {
        property: "og:title",
        content: "Galeria",
      },
      {
        property: "og:description",
        content:
          "Registros fotográficos, podcasts e vídeos das nossas atividades culturais, formativas e comunitárias.",
      },
      {
        property: "og:url",
        content: "/galeria",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: "/galeria",
      },
    ],
  }),

  component: Galeria,
});

// ------------------------------------
// TIPOS
// ------------------------------------

type OpenPhoto = {
  record: GaleriaAlbum;
  index: number;
};

// ------------------------------------
// CARD DE PODCAST / VÍDEO
// ------------------------------------

function PodcastVideoCard({ item }: { item: PodcastVideo }) {
  const isYoutube = item.plataforma === "youtube";
  const thumbnail = isYoutube ? youtubeThumbnail(item.link) : null;
  const [imageFailed, setImageFailed] = useState(false);

  const plataforma = isYoutube ? "YouTube" : "Spotify";

  const Icon = isYoutube ? Play : Headphones;

  const label = isYoutube ? "Assistir no YouTube" : "Ouvir no Spotify";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-petrol/10 bg-white shadow-[0_12px_30px_-28px_rgba(0,56,76,0.65)] transition duration-300 hover:-translate-y-1 hover:border-brand-cyan/30 hover:shadow-lg">
      {/* ÁREA VISUAL */}

      <div
        className={`relative flex aspect-video items-center justify-center overflow-hidden ${
          isYoutube ? "bg-brand-petrol" : "bg-[#163C30]"
        }`}
      >
        {thumbnail && !imageFailed && (
          <img
            src={thumbnail}
            alt={`Capa do vídeo ${item.nome}`}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <span
          className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full border-[18px] border-white/10"
          aria-hidden="true"
        />

        <span
          className="pointer-events-none absolute -bottom-16 -left-10 size-36 rounded-full border-[15px] border-brand-cyan/20"
          aria-hidden="true"
        />

        <span
          className={`relative flex size-20 items-center justify-center rounded-full border border-white/20 shadow-lg transition duration-300 group-hover:scale-110 ${
            isYoutube ? "bg-brand-red text-white" : "bg-[#1DB954] text-white"
          }`}
        >
          <Icon className="size-9" fill={isYoutube ? "currentColor" : "none"} aria-hidden="true" />
        </span>

        <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
          {plataforma}
        </span>
      </div>

      {/* CONTEÚDO */}

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-red">
          {isYoutube ? "Vídeo" : "Podcast"}
        </p>

        <h3 className="mt-2 flex-1 text-[1.05rem] font-bold leading-snug text-brand-ink">
          {item.nome}
        </h3>

        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label}: ${item.nome}`}
          className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-brand-petrol px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
        >
          {label}

          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

// ------------------------------------
// GALERIA
// ------------------------------------

function Galeria() {
  // Dados publicados no Sanity
  const { albums, podcastVideos } = Route.useLoaderData();

  const years = useMemo(
    () => Array.from(new Set(albums.map((a) => a.year))).sort((a, b) => b - a),
    [albums],
  );

  const [selectedYear, setSelectedYear] = useState<number | null>(null);

  const year =
    selectedYear !== null && years.includes(selectedYear) ? selectedYear : (years[0] ?? null);

  const [openPhoto, setOpenPhoto] = useState<OpenPhoto | null>(null);

  const [touchX, setTouchX] = useState<number | null>(null);

  // ------------------------------------
  // FILTRAR ÁLBUNS
  // ------------------------------------

  const list = useMemo(() => albums.filter((a) => a.year === year), [albums, year]);

  // ------------------------------------
  // LIGHTBOX — TECLADO
  // ------------------------------------

  useEffect(() => {
    if (!openPhoto) return;

    const total = openPhoto.record.photos.length;

    if (total === 0) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPhoto(null);
      }

      if (e.key === "ArrowRight") {
        e.preventDefault();

        setOpenPhoto((current) =>
          current
            ? {
                ...current,
                index: (current.index + 1) % current.record.photos.length,
              }
            : null,
        );
      }

      if (e.key === "ArrowLeft") {
        e.preventDefault();

        setOpenPhoto((current) =>
          current
            ? {
                ...current,
                index:
                  (current.index - 1 + current.record.photos.length) % current.record.photos.length,
              }
            : null,
        );
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [openPhoto]);

  // ------------------------------------
  // NAVEGAÇÃO POR TOQUE
  // ------------------------------------

  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setTouchX(e.touches[0].clientX);
  };

  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchX === null || !openPhoto) {
      return;
    }

    const dx = e.changedTouches[0].clientX - touchX;

    if (Math.abs(dx) > 40) {
      setOpenPhoto((current) => {
        if (!current) return null;

        const total = current.record.photos.length;

        if (total === 0) return null;

        return {
          ...current,
          index: (current.index + (dx < 0 ? 1 : -1) + total) % total,
        };
      });
    }

    setTouchX(null);
  };

  // ------------------------------------
  // NAVEGAÇÃO DO LIGHTBOX
  // ------------------------------------

  const previousPhoto = () => {
    setOpenPhoto((current) => {
      if (!current) return null;

      const total = current.record.photos.length;

      if (total === 0) return null;

      return {
        ...current,
        index: (current.index - 1 + total) % total,
      };
    });
  };

  const nextPhoto = () => {
    setOpenPhoto((current) => {
      if (!current) return null;

      const total = current.record.photos.length;

      if (total === 0) return null;

      return {
        ...current,
        index: (current.index + 1) % total,
      };
    });
  };

  const activePhoto = openPhoto ? openPhoto.record.photos[openPhoto.index] : null;

  // ------------------------------------
  // RENDERIZAÇÃO
  // ------------------------------------

  return (
    <>
      {/* HERO */}

      <PageHero
        justifySubtitle
        title="Galeria"
        eyebrow="Registros"
        subtitle="Imagens que preservam encontros, processos e experiências do Ecossistema Maggu."
        image={galeriaHero}
        accent="cyan"
        brush="#FFB400"
        compact
        decoration="hatch"
      />

      {/* CONTEÚDO */}

      <Section className="relative overflow-hidden bg-white">
        <HatchedCircle size={120} color="#08B9E6" className="absolute -right-8 -top-8 opacity-40" />

        <Triangle
          color="#FFB400"
          size={60}
          className="absolute -left-4 -top-4 opacity-80"
          rotate={20}
        />

        <div className="container-x">
          <Tabs defaultValue="fotos" onValueChange={() => setOpenPhoto(null)}>
            {/* ABAS */}

            <TabsList
              aria-label="Tipo de conteúdo"
              className="mb-7 h-auto max-w-full flex-wrap gap-1 rounded-full bg-brand-soft p-1"
            >
              <TabsTrigger
                value="fotos"
                className="rounded-full px-4 py-2 data-[state=active]:bg-brand-red data-[state=active]:text-primary-foreground"
              >
                Fotos
              </TabsTrigger>

              <TabsTrigger
                value="podcast-videos"
                className="rounded-full px-4 py-2 data-[state=active]:bg-brand-red data-[state=active]:text-primary-foreground"
              >
                Podcast / Vídeos
              </TabsTrigger>
            </TabsList>

            {/* ========================================
                FOTOS
            ======================================== */}

            <TabsContent value="fotos">
              {/* SELETOR DE ANOS */}

              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-red">
                    Registros
                  </p>

                  <BrushStroke color="#FFB400" className="mt-3 w-24" />
                </div>

                {/* DESKTOP */}

                <div
                  role="group"
                  aria-label="Selecionar ano"
                  className="hidden flex-wrap gap-2 md:flex"
                >
                  {years.map((y) => {
                    const active = y === year;

                    return (
                      <button
                        key={y}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setSelectedYear(y);
                          setOpenPhoto(null);
                        }}
                        className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                          active
                            ? "bg-brand-red text-white shadow"
                            : "bg-brand-soft text-brand-ink hover:bg-brand-gold/30"
                        }`}
                      >
                        {y}
                      </button>
                    );
                  })}
                </div>

                {/* MOBILE */}

                <div className="-mx-1 w-full overflow-x-auto md:hidden">
                  <div
                    role="group"
                    aria-label="Selecionar ano"
                    className="flex min-w-max gap-2 px-1 pb-1"
                  >
                    {years.map((y) => {
                      const active = y === year;

                      return (
                        <button
                          key={y}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setSelectedYear(y);
                            setOpenPhoto(null);
                          }}
                          className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                            active ? "bg-brand-red text-white" : "bg-brand-soft text-brand-ink"
                          }`}
                        >
                          {y}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* SEM ÁLBUNS */}

              {albums.length === 0 && (
                <p className="border-y border-brand-petrol/10 py-10 text-center text-sm text-brand-gray">
                  Nenhum álbum publicado no momento.
                </p>
              )}

              {/* ÁLBUNS DO ANO */}

              <div className="space-y-14 md:space-y-20">
                {list.map((record) => (
                  <section key={record.id} aria-labelledby={`record-${record.slug}`}>
                    {/* TÍTULO DO EVENTO */}

                    <div className="mb-6 md:mb-8">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-red">
                        Registro
                      </p>

                      <div className="mt-2">
                        <h2
                          id={`record-${record.slug}`}
                          className="max-w-3xl text-brand-ink"
                          style={{
                            fontSize: "clamp(1.6rem, 3vw, 2.6rem)",
                            lineHeight: 1.12,
                            fontWeight: 700,
                          }}
                        >
                          {record.title}
                        </h2>

                        <span className="mt-4 flex h-4 items-end gap-1.5" aria-hidden="true">
                          <span className="h-3 w-6 rounded-t-full border border-brand-cyan border-b-0" />

                          <span className="size-2 rotate-45 bg-brand-gold" />

                          <span className="h-3 w-3 rounded-tl-full bg-brand-red/80" />
                        </span>
                      </div>
                    </div>

                    {/* FOTOGRAFIAS */}

                    {record.photos.length > 0 ? (
                      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
                        {record.photos.map((foto, index) => (
                          <button
                            key={foto.id}
                            type="button"
                            onClick={() =>
                              setOpenPhoto({
                                record,
                                index,
                              })
                            }
                            className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
                            aria-label={`Ampliar foto ${index + 1} de ${record.title}`}
                          >
                            <img
                              src={foto.url}
                              alt={foto.legenda || `Foto ${index + 1} — ${record.title}`}
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                              loading="lazy"
                            />
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-brand-gray">
                        Nenhuma foto disponível para este evento.
                      </p>
                    )}
                  </section>
                ))}
              </div>
            </TabsContent>

            {/* ========================================
                PODCAST / VÍDEOS — SANITY
            ======================================== */}

            <TabsContent value="podcast-videos">
              {podcastVideos.length > 0 ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {podcastVideos.map((item) => (
                    <PodcastVideoCard key={item.id} item={item} />
                  ))}
                </div>
              ) : (
                <p className="border-y border-brand-petrol/10 py-8 text-sm leading-relaxed text-brand-gray">
                  Nenhum podcast ou vídeo publicado nesta categoria neste momento.
                </p>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </Section>

      {/* ========================================
          LIGHTBOX DE FOTOGRAFIAS
      ======================================== */}

      {openPhoto && activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização de fotos de ${openPhoto.record.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onClick={() => setOpenPhoto(null)}
        >
          {/* FECHAR */}

          <button
            type="button"
            aria-label="Fechar"
            onClick={() => setOpenPhoto(null)}
            className="absolute right-4 top-4 z-10 text-3xl text-white"
          >
            ✕
          </button>

          {/* NAVEGAÇÃO */}

          {openPhoto.record.photos.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Anterior"
                onClick={(e) => {
                  e.stopPropagation();
                  previousPhoto();
                }}
                className="absolute left-4 z-10 text-4xl text-white md:left-8"
              >
                ‹
              </button>

              <button
                type="button"
                aria-label="Próxima"
                onClick={(e) => {
                  e.stopPropagation();
                  nextPhoto();
                }}
                className="absolute right-4 z-10 text-4xl text-white md:right-8"
              >
                ›
              </button>
            </>
          )}

          {/* IMAGEM AMPLIADA */}

          <figure className="w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={activePhoto.url}
              alt={activePhoto.legenda || `Foto ${openPhoto.index + 1} — ${openPhoto.record.title}`}
              className="max-h-[80vh] w-full rounded-2xl object-contain"
            />

            <figcaption className="mt-3 text-center text-sm text-white/80">
              {activePhoto.legenda && <span className="mb-1 block">{activePhoto.legenda}</span>}
              {openPhoto.record.title} — {openPhoto.index + 1} de {openPhoto.record.photos.length}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
