
import { sanityClient } from "./sanity";

export interface GaleriaFoto {
    id: string;
    url: string;
    legenda: string;
}

export interface GaleriaAlbum {
    id: string;
    slug: string;
    title: string;
    year: number;
    description: string;
    cover: string;
    photos: GaleriaFoto[];
}

interface SanityFoto {
    _key: string;
    url: string | null;
    legenda?: string | null;
}

interface SanityEvento {
    _key: string;
    tituloEvento: string;
    fotosEvento?: SanityFoto[] | null;
}

interface SanityGaleria {
    _id: string;
    ano: string;
    eventos?: SanityEvento[] | null;
}

const GALERIA_QUERY = `
  *[
    _type == "galeria" &&
    defined(ano)
  ] | order(ano desc) {
    _id,
    ano,
    eventos[] {
      _key,
      tituloEvento,
      fotosEvento[] {
        _key,
        "url": asset->url,
        legenda
      }
    }
  }
`;

function criarSlug(texto: string): string {
    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

function mapearGalerias(
    galerias: SanityGaleria[]
): GaleriaAlbum[] {
    const albuns: GaleriaAlbum[] = [];

    for (const galeria of galerias) {
        const year = Number(galeria.ano);

        if (!Number.isInteger(year)) {
            continue;
        }

        for (const evento of galeria.eventos ?? []) {
            if (!evento.tituloEvento?.trim()) {
                continue;
            }

            const photos: GaleriaFoto[] = (
                evento.fotosEvento ?? []
            )
                .filter(
                    (foto): foto is SanityFoto & { url: string } =>
                        typeof foto.url === "string" &&
                        foto.url.length > 0
                )
                .map((foto) => ({
                    id: foto._key,
                    url: foto.url,
                    legenda: foto.legenda ?? "",
                }));

            const title = evento.tituloEvento.trim();

            const slug = [
                criarSlug(title) || "evento",
                year,
                evento._key,
            ].join("-");

            albuns.push({
                id: `${galeria._id}-${evento._key}`,
                slug,
                title,
                year,
                description: `Registros fotográficos de ${title}, realizado pela Associação Maggu.`,
                cover: photos[0]?.url ?? "",
                photos,
            });
        }
    }

    return albuns.sort((a, b) => {
        if (a.year !== b.year) {
            return b.year - a.year;
        }

        return a.title.localeCompare(b.title, "pt-BR");
    });
}

export async function getGaleriaAlbums(): Promise<
    GaleriaAlbum[]
> {
    const galerias =
        await sanityClient.fetch<SanityGaleria[]>(
            GALERIA_QUERY
        );

    return mapearGalerias(galerias);
}

export async function getGaleriaAlbumBySlug(
    slug: string
): Promise<GaleriaAlbum | null> {
    const albuns = await getGaleriaAlbums();

    return (
        albuns.find((album) => album.slug === slug) ??
        null
    );
}