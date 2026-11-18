import { VideoPreview } from "@/components/VideoPreview";

import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { useEffect, useState, type TouchEvent } from "react";

import {
  ArrowLeft,
  CalendarDays,
  Check,
  Facebook,
  Instagram,
  Link2,
  Linkedin,
  MessageCircle,
} from "lucide-react";

import { PortableText } from "@portabletext/react";
import type { PortableTextComponents } from "@portabletext/react";

import { Section } from "@/components/PageHero";

import { getNoticiaBySlug, getNoticiasRelacionadas, formatNoticiaDate } from "@/lib/noticiasSanity";

import type { NoticiaMidia } from "@/lib/noticiasSanity";

// ------------------------------------
// COMPONENTES DO TEXTO FORMATADO
// ------------------------------------

const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="text-justify mb-5 text-[15px] leading-[1.8] text-brand-gray md:text-base">
        {children}
      </p>
    ),

    h2: ({ children }) => (
      <h2 className="mb-4 mt-8 text-2xl font-bold text-brand-ink">{children}</h2>
    ),

    h3: ({ children }) => (
      <h3 className="mb-3 mt-6 text-xl font-bold text-brand-ink">{children}</h3>
    ),

    h4: ({ children }) => (
      <h4 className="mb-3 mt-5 text-lg font-bold text-brand-ink">{children}</h4>
    ),

    blockquote: ({ children }) => (
      <blockquote className="text-justify my-6 border-l-4 border-brand-red pl-5 italic text-brand-gray">
        {children}
      </blockquote>
    ),
  },

  marks: {
    strong: ({ children }) => <strong className="font-bold text-brand-ink">{children}</strong>,

    em: ({ children }) => <em className="italic">{children}</em>,

    link: ({ children, value }) => {
      const href = typeof value?.href === "string" ? value.href : "";

      const seguro = /^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(href);

      if (!seguro) return <>{children}</>;

      return (
        <a
          href={href}
          target={/^https?:\/\//i.test(href) ? "_blank" : undefined}
          rel={/^https?:\/\//i.test(href) ? "noopener noreferrer" : undefined}
          className="font-medium text-brand-red underline underline-offset-4 hover:text-brand-petrol"
        >
          {children}
        </a>
      );
    },
  },

  list: {
    bullet: ({ children }) => (
      <ul className="mb-5 list-disc space-y-2 pl-6 text-brand-gray">{children}</ul>
    ),

    number: ({ children }) => (
      <ol className="mb-5 list-decimal space-y-2 pl-6 text-brand-gray">{children}</ol>
    ),
  },

  listItem: {
    bullet: ({ children }) => <li className="text-justify leading-[1.8]">{children}</li>,

    number: ({ children }) => <li className="text-justify leading-[1.8]">{children}</li>,
  },
};

// ------------------------------------
// ROTA
// ------------------------------------

export const Route = createFileRoute("/noticias/$slug")({
  loader: async ({ params }) => {
    const n = await getNoticiaBySlug(params.slug);

    if (!n) {
      throw notFound();
    }

    const related = await getNoticiasRelacionadas(params.slug);

    return { n, related };
  },

  head: ({ loaderData }) => {
    const n = loaderData?.n;

    return {
      meta: [
        {
          title: n ? `${n.title}` : "Notícia",
        },
        {
          name: "description",
          content: n?.excerpt ?? "",
        },
        {
          property: "og:title",
          content: n?.title ?? "Notícia",
        },
        {
          property: "og:description",
          content: n?.excerpt ?? "",
        },
        {
          property: "og:type",
          content: "article",
        },
        {
          property: "og:url",
          content: n ? `/noticias/${n.slug}` : "/noticias",
        },
        {
          name: "twitter:card",
          content: n?.image ? "summary_large_image" : "summary",
        },

        ...(n?.image
          ? [
              {
                property: "og:image",
                content: n.image,
              },
              {
                name: "twitter:image",
                content: n.image,
              },
            ]
          : []),

        ...(!n
          ? [
              {
                name: "robots",
                content: "noindex",
              },
            ]
          : []),
      ],

      links: n
        ? [
            {
              rel: "canonical",
              href: `/noticias/${n.slug}`,
            },
          ]
        : [],
    };
  },

  component: NewsDetail,

  notFoundComponent: () => (
    <div className="container-x py-32 text-center">
      <h1 className="font-display text-3xl font-black">Notícia não encontrada</h1>

      <p className="mt-3 text-brand-gray">A notícia solicitada não está disponível.</p>

      <Link
        to="/noticias"
        className="mt-6 inline-flex rounded-full bg-brand-red px-5 py-3 font-semibold text-white"
      >
        Ver notícias
      </Link>
    </div>
  ),
});

// ------------------------------------
// PÁGINA DE DETALHES
// ------------------------------------

function NewsDetail() {
  const { n, related } = Route.useLoaderData();

  const gallery = n.gallery;

  const fotos = gallery.filter((item): item is NoticiaMidia => item.tipo === "foto");

  const videos = gallery.filter((item) => item.tipo === "video");

  const [lb, setLb] = useState<number | null>(null);

  const [copyFeedback, setCopyFeedback] = useState<"link" | "instagram" | null>(null);

  const [touchX, setTouchX] = useState<number | null>(null);

  const formattedDate = formatNoticiaDate(n.date, "longo");

  // ------------------------------------
  // COMPARTILHAMENTO
  // ------------------------------------

  const currentUrl = () => window.location.href;

  const openShare = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer,width=720,height=640");
  };

  const copyWithFallback = (url: string) => {
    const input = document.createElement("textarea");

    input.value = url;
    input.style.position = "fixed";
    input.style.opacity = "0";

    document.body.appendChild(input);
    input.select();

    const success = document.execCommand("copy");

    input.remove();

    return success;
  };

  const copyCurrentLink = async (target: "link" | "instagram") => {
    const url = currentUrl();
    let copied = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        copied = true;
      } else {
        copied = copyWithFallback(url);
      }
    } catch {
      copied = copyWithFallback(url);
    }

    if (!copied) return;

    setCopyFeedback(target);

    window.setTimeout(() => {
      setCopyFeedback(null);
    }, 2600);
  };

  // ------------------------------------
  // NAVEGAÇÃO DO LIGHTBOX
  // ------------------------------------

  const totalFotos = fotos.length;

  const previousPhoto = () => {
    if (!totalFotos) return;

    setLb((current) => (current === null ? null : (current - 1 + totalFotos) % totalFotos));
  };

  const nextPhoto = () => {
    if (!totalFotos) return;

    setLb((current) => (current === null ? null : (current + 1) % totalFotos));
  };

  useEffect(() => {
    if (lb === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLb(null);
      }

      if (e.key === "ArrowRight") {
        e.preventDefault();
        nextPhoto();
      }

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        previousPhoto();
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [lb, totalFotos]);

  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setTouchX(e.touches[0].clientX);
  };

  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchX === null || lb === null || !totalFotos) {
      return;
    }

    const dx = e.changedTouches[0].clientX - touchX;

    if (Math.abs(dx) > 40) {
      setLb((current) =>
        current === null ? null : (current + (dx < 0 ? 1 : -1) + totalFotos) % totalFotos,
      );
    }

    setTouchX(null);
  };

  const fotoAtual = lb !== null ? fotos[lb] : null;

  return (
    <>
      {/* ------------------------------------
          HERO DA NOTÍCIA
      ------------------------------------ */}

      <section className="relative isolate flex min-h-[430px] items-end overflow-hidden md:h-[410px] md:min-h-0 lg:h-[440px]">
        {n.image && (
          <img src={n.image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        )}

        <div className="absolute inset-0 -z-20 bg-brand-petrol" />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-ink/90 via-brand-petrol/70 to-brand-ink/25" />

        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-ink/45 via-transparent to-brand-ink/75" />

        <div className="container-x w-full pb-16 pt-24 md:pb-7 md:pt-24">
          {/* VOLTAR */}

          <Link
            to="/noticias"
            className="group inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-background/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary-foreground/85 shadow-sm backdrop-blur-md transition hover:text-brand-gold"
          >
            <ArrowLeft
              className="size-4 transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            Voltar para Notícias
          </Link>

          {/* CATEGORIAS E DATA */}

          <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary-foreground/80">
            {n.categories.map((categoria) => (
              <span
                key={categoria}
                className="rounded-full border border-primary-foreground/20 bg-background/10 px-3 py-1.5 shadow-sm backdrop-blur-md"
              >
                {categoria}
              </span>
            ))}

            <time
              dateTime={n.date}
              className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/15 bg-background/10 px-3 py-1.5 backdrop-blur-md"
            >
              <CalendarDays className="size-3.5 text-brand-gold" aria-hidden="true" />

              {formattedDate}
            </time>
          </div>

          {/* TÍTULO */}

          <h1 className="mt-4 max-w-4xl text-[clamp(1.75rem,7.2vw,2rem)] font-bold leading-[1.12] text-primary-foreground [overflow-wrap:break-word] [text-shadow:0_4px_22px_rgb(0_0_0_/_0.35)] md:text-[36px] md:leading-[1.08] lg:text-[44px]">
            {n.title}
          </h1>

          {/* RESUMO */}

          <p className="text-justify mt-4 max-w-3xl text-[15px] leading-[1.55] text-primary-foreground/90 md:mt-3 lg:text-[17px]">
            {n.excerpt}
          </p>
        </div>
      </section>

      {/* ------------------------------------
          TEXTO DA NOTÍCIA
      ------------------------------------ */}

      <Section className="bg-white pb-5 md:pb-7">
        <div className="container-x max-w-3xl">
          <div className="text-brand-gray">
            {n.texto.length > 0 ? (
              <PortableText value={n.texto} components={portableTextComponents} />
            ) : (
              <p className="text-sm text-brand-gray">
                O texto desta notícia ainda não está disponível.
              </p>
            )}
          </div>

          {/* ------------------------------------
              COMPARTILHAMENTO
          ------------------------------------ */}

          <div className="mt-10 border-t border-brand-ink/10 pt-8 md:mt-12 md:pt-10">
            <h2 className="text-sm font-semibold text-brand-ink">Compartilhe esta notícia</h2>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              {/* FACEBOOK */}

              <button
                type="button"
                aria-label="Compartilhar no Facebook"
                title="Facebook"
                onClick={() =>
                  openShare(
                    `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                      currentUrl(),
                    )}`,
                  )
                }
                className="group relative inline-flex size-11 items-center justify-center rounded-lg border border-brand-ink/15 bg-white/55 text-brand-ink shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-brand-red/55 hover:bg-brand-red/10 hover:text-brand-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/50"
              >
                <Facebook className="size-[18px]" aria-hidden="true" />
              </button>

              {/* INSTAGRAM */}

              <button
                type="button"
                aria-label="Copiar link para compartilhar no Instagram"
                title="Instagram"
                onClick={() => void copyCurrentLink("instagram")}
                className="group relative inline-flex size-11 items-center justify-center rounded-lg border border-brand-ink/15 bg-white/55 text-brand-ink shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-brand-red/55 hover:bg-brand-red/10 hover:text-brand-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/50"
              >
                {copyFeedback === "instagram" ? (
                  <Check className="size-[18px]" />
                ) : (
                  <Instagram className="size-[18px]" />
                )}
              </button>

              {/* LINKEDIN */}

              <button
                type="button"
                aria-label="Compartilhar no LinkedIn"
                title="LinkedIn"
                onClick={() =>
                  openShare(
                    `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                      currentUrl(),
                    )}`,
                  )
                }
                className="group relative inline-flex size-11 items-center justify-center rounded-lg border border-brand-ink/15 bg-white/55 text-brand-ink shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-brand-red/55 hover:bg-brand-red/10 hover:text-brand-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/50"
              >
                <Linkedin className="size-[18px]" aria-hidden="true" />
              </button>

              {/* WHATSAPP */}

              <button
                type="button"
                aria-label="Compartilhar no WhatsApp"
                title="WhatsApp"
                onClick={() =>
                  openShare(
                    `https://wa.me/?text=${encodeURIComponent(`${n.title} — ${currentUrl()}`)}`,
                  )
                }
                className="group relative inline-flex size-11 items-center justify-center rounded-lg border border-brand-ink/15 bg-white/55 text-brand-ink shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-brand-red/55 hover:bg-brand-red/10 hover:text-brand-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/50"
              >
                <MessageCircle className="size-[18px]" aria-hidden="true" />
              </button>

              {/* COPIAR LINK */}

              <button
                type="button"
                aria-label="Copiar link da notícia"
                title="Copiar link"
                onClick={() => void copyCurrentLink("link")}
                className="group relative inline-flex size-11 items-center justify-center rounded-lg border border-brand-ink/15 bg-white/55 text-brand-ink shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-brand-red/55 hover:bg-brand-red/10 hover:text-brand-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/50"
              >
                {copyFeedback === "link" ? (
                  <Check className="size-[18px]" />
                ) : (
                  <Link2 className="size-[18px]" />
                )}
              </button>
            </div>

            <p className="mt-3 min-h-5 text-xs text-brand-gray" aria-live="polite">
              {copyFeedback === "instagram"
                ? "Link copiado para compartilhar no Instagram."
                : copyFeedback === "link"
                  ? "Link copiado."
                  : ""}
            </p>
          </div>
        </div>
      </Section>

      {/* ------------------------------------
          GALERIA DE FOTOS
      ------------------------------------ */}

      {fotos.length > 0 && (
        <section className="bg-white pb-12 pt-0 md:pb-16">
          <div className="container-x">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand-red">
              Galeria
            </p>

            <h2
              className="text-brand-ink"
              style={{
                fontSize: "clamp(1.5rem, 2.2vw, 2rem)",
                lineHeight: 1.15,
                fontWeight: 700,
              }}
            >
              Registros desta notícia
            </h2>

            <p className="mt-2 text-sm text-brand-gray">Imagens que acompanham a cobertura.</p>

            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
              {fotos.map((foto, i) => (
                <button
                  key={foto.id}
                  type="button"
                  onClick={() => setLb(i)}
                  aria-label={`Ampliar foto ${i + 1} de ${n.title}`}
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-brand-soft"
                >
                  <img
                    src={foto.url}
                    alt={`Foto ${i + 1} — ${n.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ------------------------------------
          VÍDEOS DA NOTÍCIA
      ------------------------------------ */}

      {videos.length > 0 && (
        <section className="bg-white pb-12 md:pb-16">
          <div className="container-x">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand-red">
              Vídeos
            </p>

            <h2 className="text-2xl font-bold text-brand-ink">Vídeos desta notícia</h2>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {videos.map((video) => (
                <article
                  key={video.id}
                  className="overflow-hidden rounded-xl border border-brand-petrol/10 bg-white"
                >
                  <VideoPreview
                    src={video.url}
                    className="aspect-video w-full bg-black object-contain"
                    aria-label={video.titulo || `Vídeo da notícia ${n.title}`}
                  />

                  {video.titulo && (
                    <div className="p-4">
                      <h3 className="font-semibold text-brand-ink">{video.titulo}</h3>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ------------------------------------
          NOTÍCIAS RELACIONADAS
      ------------------------------------ */}

      {related.length > 0 && (
        <Section className="bg-brand-soft">
          <div className="container-x">
            <h2 className="mb-6 font-display text-2xl font-black text-brand-ink">
              Notícias relacionadas
            </h2>

            <div className="grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.id}
                  to="/noticias/$slug"
                  params={{ slug: r.slug }}
                  className="block overflow-hidden rounded-2xl bg-white transition hover:shadow-lg"
                >
                  {r.image ? (
                    <img
                      src={r.image}
                      alt=""
                      className="aspect-video w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="aspect-video bg-brand-petrol/10" />
                  )}

                  <div className="p-5">
                    <p className="text-xs font-bold uppercase text-brand-red">{r.category}</p>

                    <h3 className="mt-2 font-display font-black text-brand-ink">{r.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* ------------------------------------
          LIGHTBOX
      ------------------------------------ */}

      {fotoAtual && lb !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Fotografias da notícia ${n.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onClick={() => setLb(null)}
        >
          <button
            type="button"
            aria-label="Fechar"
            onClick={() => setLb(null)}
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

          <figure className="w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={fotoAtual.url}
              alt={`Foto ${lb + 1} — ${n.title}`}
              className="max-h-[80vh] w-full rounded-2xl object-contain"
            />

            <figcaption className="mt-3 text-center text-sm text-white/80">
              {n.title} — {lb + 1} de {totalFotos}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
