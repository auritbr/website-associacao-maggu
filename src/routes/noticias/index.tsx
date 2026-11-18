import heroImage from "@/assets/noticias/hero-noticias.png";

import { createFileRoute, Link } from "@tanstack/react-router";

import { useEffect, useMemo, useState } from "react";

import { PageHero, Section } from "@/components/PageHero";

import { BrushStroke } from "@/components/Shapes";

import {
  getNoticias,
  formatNoticiaDate,
  normalizarPesquisa,
  NOTICIAS_CATEGORIAS,
} from "@/lib/noticiasSanity";

// ------------------------------------
// ROTA
// ------------------------------------

export const Route = createFileRoute("/noticias/")({
  loader: async () => {
    const noticias = await getNoticias();

    return { noticias };
  },

  head: () => ({
    meta: [
      {
        title: "Notícias",
      },
      {
        name: "description",
        content:
          "Últimas notícias, oficinas, espetáculos e ações culturais da Associação Sócio Cultural Maggu.",
      },
      {
        property: "og:title",
        content: "Notícias",
      },
      {
        property: "og:description",
        content: "Últimas notícias da Associação Sócio Cultural Maggu.",
      },
      {
        property: "og:url",
        content: "/noticias",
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
        href: "/noticias",
      },
    ],
  }),

  component: Noticias,
});

// ------------------------------------
// CORES DAS CATEGORIAS
// ------------------------------------

const catColors: Record<string, string> = {
  Apresentações: "#ED1C24",
  Oficinas: "#08B9E6",
  Parcerias: "#FFB400",
  Comunidade: "#FF7A00",
  Formação: "#B8DC4B",
  Institucional: "#00384C",
};

const PAGE_SIZE = 9;

// ------------------------------------
// COMPONENTE
// ------------------------------------

function Noticias() {
  // Notícias publicadas no Sanity
  const { noticias } = Route.useLoaderData();

  // Todas as categorias cadastráveis
  const categories = useMemo(() => ["Todas", ...NOTICIAS_CATEGORIAS], []);

  const [cat, setCat] = useState("Todas");

  const [query, setQuery] = useState("");

  const [debounced, setDebounced] = useState("");

  const [page, setPage] = useState(1);

  // ------------------------------------
  // PESQUISA COM DEBOUNCE
  // ------------------------------------

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebounced(normalizarPesquisa(query));

      setPage(1);
    }, 200);

    return () => {
      window.clearTimeout(timer);
    };
  }, [query]);

  // ------------------------------------
  // FILTRAR NOTÍCIAS
  // ------------------------------------

  const filtered = useMemo(() => {
    return noticias.filter((n) => {
      // Filtro por categoria
      if (cat !== "Todas" && !n.categories.includes(cat)) {
        return false;
      }

      // Sem pesquisa, mostra todas
      if (!debounced) {
        return true;
      }

      // Pesquisa por título, resumo,
      // texto e categorias.
      const hay = normalizarPesquisa([n.title, n.excerpt, n.searchText, ...n.categories].join(" "));

      return hay.includes(debounced);
    });
  }, [noticias, cat, debounced]);

  // ------------------------------------
  // PAGINAÇÃO
  // ------------------------------------

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const currentPage = Math.min(page, totalPages);

  const paged = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;

    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, currentPage]);

  const clearAll = () => {
    setQuery("");
    setDebounced("");
    setCat("Todas");
    setPage(1);
  };

  return (
    <>
      {/* ------------------------------------
          HERO
      ------------------------------------ */}

      <PageHero
        title="Notícias"
        eyebrow="Notícias"
        subtitle="Acompanhe as ações, encontros e novidades da Associação Maggu."
        image={heroImage}
        accent="gold"
        brush="#08B9E6"
      />

      {/* ------------------------------------
          CONTEÚDO
      ------------------------------------ */}

      <Section className="bg-white">
        <div className="container-x">
          {/* ------------------------------------
              PESQUISA E FILTROS
          ------------------------------------ */}

          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            {/* PESQUISA */}

            <div className="relative w-full md:max-w-sm">
              <label htmlFor="news-search" className="sr-only">
                Pesquisar notícias
              </label>

              <span
                className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gray"
                aria-hidden="true"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="7" />

                  <path d="m20 20-3.5-3.5" />
                </svg>
              </span>

              <input
                id="news-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Pesquisar notícias"
                className="w-full rounded-full border border-black/10 bg-brand-soft py-2.5 pl-9 pr-10 text-sm outline-none focus:border-brand-red focus:bg-white"
              />

              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Limpar pesquisa"
                  className="absolute right-2 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-brand-gray hover:bg-black/5"
                >
                  ✕
                </button>
              )}
            </div>

            {/* CATEGORIAS */}

            <div className="flex flex-wrap items-center gap-2">
              <span
                className="text-xs uppercase tracking-widest text-brand-gray"
                style={{
                  fontWeight: 600,
                }}
              >
                Categoria:
              </span>

              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setCat(c);
                    setPage(1);
                  }}
                  aria-pressed={cat === c}
                  className={`rounded-full px-3 py-1.5 text-xs transition ${
                    cat === c
                      ? "bg-brand-red text-white"
                      : "bg-brand-soft text-brand-ink hover:bg-brand-gold/30"
                  }`}
                  style={{
                    fontWeight: 600,
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* ------------------------------------
              SEM RESULTADOS
          ------------------------------------ */}

          {paged.length === 0 ? (
            <div className="py-16 text-center">
              <h3
                className="text-brand-ink"
                style={{
                  fontSize: "1.35rem",
                  fontWeight: 700,
                }}
              >
                Nenhuma notícia encontrada
              </h3>

              <p className="mt-2 text-brand-gray">
                {noticias.length === 0
                  ? "Nenhuma notícia publicada no momento."
                  : "Tente utilizar outros termos ou selecionar outra categoria."}
              </p>

              {(query || cat !== "Todas") && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="mt-5 inline-flex rounded-full bg-brand-red px-6 py-2.5 text-sm text-white"
                  style={{
                    fontWeight: 600,
                  }}
                >
                  Limpar pesquisa
                </button>
              )}
            </div>
          ) : (
            /* ------------------------------------
                CARDS DAS NOTÍCIAS
            ------------------------------------ */

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {paged.map((n) => (
                <article
                  key={n.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white transition hover:shadow-lg"
                >
                  {/* CAPA */}

                  <div className="aspect-video overflow-hidden bg-brand-soft">
                    {n.image ? (
                      <img
                        src={n.image}
                        alt=""
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-brand-petrol/10">
                        <span className="text-xs font-semibold text-brand-petrol/50">
                          Associação Maggu
                        </span>
                      </div>
                    )}
                  </div>

                  {/* CONTEÚDO */}

                  <div className="flex flex-1 flex-col p-5">
                    {/* CATEGORIA E DATA */}

                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className="uppercase tracking-widest"
                        style={{
                          color: catColors[n.category] ?? "#ED1C24",
                          fontWeight: 600,
                        }}
                      >
                        {n.category}
                      </span>

                      <span className="text-brand-gray">·</span>

                      <time dateTime={n.date} className="text-brand-gray">
                        {formatNoticiaDate(n.date, "curto")}
                      </time>
                    </div>

                    {/* TÍTULO */}

                    <h3
                      className="mt-2 text-brand-ink"
                      style={{
                        fontSize: "clamp(1.05rem, 1.35vw, 1.2rem)",
                        lineHeight: 1.25,
                        fontWeight: 600,
                        display: "-webkit-box",
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {n.title}
                    </h3>

                    {/* RESUMO */}

                    <p
                      className="mt-2 flex-1 text-justify text-sm text-brand-gray"
                      style={{
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {n.excerpt}
                    </p>

                    {/* LEIA MAIS */}

                    <Link
                      to="/noticias/$slug"
                      target="_blank"
                      rel="noopener noreferrer"
                      params={{
                        slug: n.slug,
                      }}
                      className="mt-4 inline-flex items-center text-sm text-brand-red transition hover:text-brand-petrol"
                      style={{
                        fontWeight: 600,
                      }}
                    >
                      Leia mais →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* ------------------------------------
              PAGINAÇÃO
          ------------------------------------ */}

          {totalPages > 1 && (
            <nav
              aria-label="Paginação das notícias"
              className="mt-10 flex flex-wrap justify-center gap-2"
            >
              {Array.from({
                length: totalPages,
              }).map((_, i) => {
                const pageNumber = i + 1;

                return (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => setPage(pageNumber)}
                    aria-label={`Página ${pageNumber}`}
                    aria-current={currentPage === pageNumber ? "page" : undefined}
                    className={`size-9 rounded-full text-sm transition ${
                      currentPage === pageNumber
                        ? "bg-brand-red text-white"
                        : "bg-brand-soft text-brand-ink hover:bg-brand-gold/30"
                    }`}
                    style={{
                      fontWeight: 600,
                    }}
                  >
                    {pageNumber}
                  </button>
                );
              })}
            </nav>
          )}

          {/* ELEMENTO DECORATIVO */}

          <div className="mt-8">
            <BrushStroke color="#FFB400" className="w-32" />
          </div>
        </div>
      </Section>
    </>
  );
}
