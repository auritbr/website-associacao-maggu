import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { useEffect, useState } from "react";

import { PageHero, Section } from "@/components/PageHero";

import galeriaHero from "@/assets/galeria/hero-galeria.png";

import { getGaleriaAlbumBySlug } from "@/lib/galeriaSanity";

export const Route = createFileRoute("/galeria/$slug")({
  loader: async ({ params }) => {
    const a = await getGaleriaAlbumBySlug(params.slug);

    if (!a) {
      throw notFound();
    }

    return { a };
  },

  head: ({ loaderData }) => {
    const a = loaderData?.a;

    return {
      meta: [
        {
          title: a ? `${a.title} (${a.year})` : "Álbum não encontrado",
        },
        {
          name: "description",
          content: a?.description ?? "Registros fotográficos da Associação Maggu.",
        },
        {
          property: "og:title",
          content: a?.title ?? "Álbum",
        },
        {
          property: "og:description",
          content: a?.description ?? "Registros fotográficos da Associação Maggu.",
        },
        {
          property: "og:type",
          content: "website",
        },
        {
          property: "og:url",
          content: a ? `/galeria/${a.slug}` : "/galeria",
        },
        {
          name: "twitter:card",
          content: a?.cover ? "summary_large_image" : "summary",
        },
        ...(a?.cover
          ? [
              {
                property: "og:image",
                content: a.cover,
              },
            ]
          : []),
        ...(!a
          ? [
              {
                name: "robots",
                content: "noindex",
              },
            ]
          : []),
      ],

      links: a
        ? [
            {
              rel: "canonical",
              href: `/galeria/${a.slug}`,
            },
          ]
        : [],
    };
  },

  component: AlbumDetail,

  notFoundComponent: AlbumNaoEncontrado,
});

function AlbumNaoEncontrado() {
  return (
    <Section className="bg-white">
      <div className="container-x py-32 text-center">
        <h1 className="font-display text-3xl font-black text-brand-ink">Álbum não encontrado</h1>

        <p className="mt-4 text-brand-gray">O álbum solicitado não está disponível.</p>

        <Link
          to="/galeria"
          className="mt-6 inline-flex rounded-full bg-brand-red px-5 py-3 font-semibold text-white transition hover:bg-brand-petrol"
        >
          Ver galeria
        </Link>
      </div>
    </Section>
  );
}

function AlbumDetail() {
  const { a } = Route.useLoaderData();

  const [open, setOpen] = useState<number | null>(null);

  const totalFotos = a.photos.length;

  useEffect(() => {
    if (open === null || totalFotos === 0) {
      return;
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
      }

      if (e.key === "ArrowRight") {
        setOpen((v) => (v === null ? null : (v + 1) % totalFotos));
      }

      if (e.key === "ArrowLeft") {
        setOpen((v) => (v === null ? null : (v - 1 + totalFotos) % totalFotos));
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [open, totalFotos]);

  const fotoAtual = open !== null ? a.photos[open] : null;

  return (
    <>
      {/* HERO */}

      <PageHero
        title={a.title}
        eyebrow={`Registro · ${a.year}`}
        subtitle={a.description}
        image={a.cover || galeriaHero}
        accent="gold"
        variant="detail"
      />

      {/* FOTOGRAFIAS */}

      <Section className="bg-white">
        <div className="container-x">
          {totalFotos > 0 ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {a.photos.map((foto, idx) => (
                <button
                  key={foto.id}
                  type="button"
                  onClick={() => setOpen(idx)}
                  aria-label={`Ampliar foto ${idx + 1} de ${a.title}`}
                  className="group relative aspect-square overflow-hidden rounded-2xl bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
                >
                  <img
                    src={foto.url}
                    alt={foto.legenda || `Foto ${idx + 1} de ${a.title}`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          ) : (
            <p className="py-10 text-center text-sm text-brand-gray">
              Nenhuma fotografia publicada neste álbum.
            </p>
          )}

          <Link
            to="/galeria"
            className="mt-10 inline-flex rounded-full bg-brand-ink px-5 py-3 font-semibold text-white transition hover:bg-brand-red"
          >
            ← Voltar à galeria
          </Link>
        </div>
      </Section>

      {/* LIGHTBOX */}

      {fotoAtual && open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização de fotos de ${a.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          onClick={() => setOpen(null)}
        >
          <button
            type="button"
            aria-label="Fechar"
            onClick={() => setOpen(null)}
            className="absolute right-4 top-4 z-10 text-3xl text-white"
          >
            ✕
          </button>

          {totalFotos > 1 && (
            <>
              <button
                type="button"
                aria-label="Anterior"
                onClick={(e) => {
                  e.stopPropagation();

                  setOpen((v) => (v === null ? null : (v - 1 + totalFotos) % totalFotos));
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

                  setOpen((v) => (v === null ? null : (v + 1) % totalFotos));
                }}
                className="absolute right-4 z-10 text-4xl text-white md:right-8"
              >
                ›
              </button>
            </>
          )}

          <figure className="w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={fotoAtual.url}
              alt={fotoAtual.legenda || `Foto ${open + 1} de ${a.title}`}
              className="max-h-[80vh] w-full rounded-2xl object-contain"
            />

            <figcaption className="mt-3 text-center text-sm text-white/80">
              {fotoAtual.legenda && <span className="mb-1 block">{fotoAtual.legenda}</span>}
              {a.title} — {open + 1} de {totalFotos}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
