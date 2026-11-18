
import type { PortableTextBlock } from "@portabletext/types";
import { sanityClient } from "./sanity";

// ------------------------------------
// TIPOS
// ------------------------------------

export const NOTICIAS_CATEGORIAS = [
    "Apresentações",
    "Oficinas",
    "Parcerias",
    "Comunidade",
    "Formação",
    "Institucional",
] as const;

export type NoticiaCategoria =
    (typeof NOTICIAS_CATEGORIAS)[number];

export interface NoticiaMidia {
    id: string;
    tipo: "foto" | "video";
    url: string;
    titulo?: string;
}

export interface Noticia {
    id: string;
    title: string;
    slug: string;
    date: string;
    category: string;
    categories: string[];
    excerpt: string;
    image: string;
    texto: PortableTextBlock[];
    gallery: NoticiaMidia[];
    searchText: string;
}

interface SanityNoticia {
    _id: string;
    titulo: string;
    slug: string;
    data: string;
    tags?: string[] | null;
    descricao?: string | null;
    capaUrl?: string | null;
    texto?: PortableTextBlock[] | null;
    galeria?: {
        _key: string;
        _type: string;
        url?: string | null;
        titulo?: string | null;
    }[] | null;
    searchText?: string | null;
}

// ------------------------------------
// CAMPOS COMPARTILHADOS
// ------------------------------------

const CAMPOS_NOTICIA = `
  _id,
  titulo,
  "slug": slug.current,
  data,
  tags,
  descricao,
  "capaUrl": capa.asset->url,
  texto,
  galeria[] {
    _key,
    _type,
    "url": asset->url,
    titulo
  },
  "searchText": pt::text(texto)
`;

// ------------------------------------
// CONSULTAS GROQ
// ------------------------------------

const NOTICIAS_QUERY = `
  *[
    _type == "noticia" &&
    defined(slug.current)
  ] | order(data desc, _createdAt desc) {
    ${CAMPOS_NOTICIA}
  }
`;

const NOTICIA_SLUG_QUERY = `
  *[
    _type == "noticia" &&
    slug.current == $slug
  ][0] {
    ${CAMPOS_NOTICIA}
  }
`;

const NOTICIAS_RELACIONADAS_QUERY = `
  *[
    _type == "noticia" &&
    defined(slug.current) &&
    slug.current != $slug
  ] | order(data desc, _createdAt desc) [0...3] {
    ${CAMPOS_NOTICIA}
  }
`;

// ------------------------------------
// MAPEAMENTO DOS DADOS
// ------------------------------------

function mapearNoticia(
    noticia: SanityNoticia
): Noticia {
    const categories = noticia.tags ?? [];

    const gallery: NoticiaMidia[] = (
        noticia.galeria ?? []
    )
        .filter(
            (
                midia
            ): midia is typeof midia & {
                url: string;
            } =>
                typeof midia.url === "string" &&
                midia.url.length > 0 &&
                ["foto", "video"].includes(midia._type)
        )
        .map((midia) => ({
            id: midia._key,
            tipo:
                midia._type === "video"
                    ? "video"
                    : "foto",
            url: midia.url,
            titulo: midia.titulo ?? undefined,
        }));

    return {
        id: noticia._id,
        title: noticia.titulo,
        slug: noticia.slug,
        date: noticia.data,
        category:
            categories[0] ?? "Institucional",
        categories,
        excerpt: noticia.descricao ?? "",
        image: noticia.capaUrl ?? "",
        texto: noticia.texto ?? [],
        gallery,
        searchText: noticia.searchText ?? "",
    };
}

// ------------------------------------
// LISTAR NOTÍCIAS
// ------------------------------------

export async function getNoticias(): Promise<
    Noticia[]
> {
    const noticias =
        await sanityClient.fetch<SanityNoticia[]>(
            NOTICIAS_QUERY
        );

    return noticias.map(mapearNoticia);
}

// ------------------------------------
// BUSCAR NOTÍCIA PELO SLUG
// ------------------------------------

export async function getNoticiaBySlug(
    slug: string
): Promise<Noticia | null> {
    const noticia =
        await sanityClient.fetch<SanityNoticia | null>(
            NOTICIA_SLUG_QUERY,
            { slug }
        );

    if (!noticia) {
        return null;
    }

    return mapearNoticia(noticia);
}

// ------------------------------------
// NOTÍCIAS RELACIONADAS
// ------------------------------------

export async function getNoticiasRelacionadas(
    slug: string
): Promise<Noticia[]> {
    const noticias =
        await sanityClient.fetch<SanityNoticia[]>(
            NOTICIAS_RELACIONADAS_QUERY,
            { slug }
        );

    return noticias.map(mapearNoticia);
}

// ------------------------------------
// FORMATAR DATA
// ------------------------------------

export function formatNoticiaDate(
    date: string,
    formato: "curto" | "longo" = "longo"
): string {
    if (!date) return "";

    const [ano, mes, dia] =
        date.split("-").map(Number);

    if (!ano || !mes || !dia) {
        return date;
    }

    const data = new Date(
        Date.UTC(ano, mes - 1, dia)
    );

    return new Intl.DateTimeFormat(
        "pt-BR",
        formato === "curto"
            ? {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                timeZone: "UTC",
            }
            : {
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "UTC",
            }
    ).format(data);
}

// ------------------------------------
// NORMALIZAÇÃO DA PESQUISA
// ------------------------------------

export function normalizarPesquisa(
    texto: string
): string {
    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}