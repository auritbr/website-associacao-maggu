import { sanityClient } from "./sanity";

export interface GaleriaImprensa {
    id: string;
    slug: string;
    titulo: string;
    ano: string;
    capa: string;
    quantidadeFotos: number;
}
export interface ReleaseImprensa {
    id: string;
    titulo: string;
    data: string;
    descricao: string;
    arquivoUrl: string;
}
export interface ApoioImprensa {
    id: string;
    titulo: string;
    descricao: string;
    arquivoUrl: string;
}

interface EventoGaleriaSanity {
    _key: string;
    tituloEvento: string;
    fotosEvento?: { url?: string | null }[] | null;
}
interface GaleriaSanity {
    _id: string;
    ano: string;
    eventos?: EventoGaleriaSanity[] | null;
}

// Mesmo formato de slug utilizado em galeriaSanity.ts.
function criarSlug(texto: string): string {
    return texto.normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

const GALERIAS_QUERY = `
  *[_type == "galeria" && defined(ano)] | order(ano desc) {
    _id,
    ano,
    eventos[] {
      _key,
      tituloEvento,
      fotosEvento[] { "url": asset->url }
    }
  }
`;

const RELEASES_QUERY = `
  *[_type == "releaseImprensa" && defined(titulo) && defined(arquivo.asset)]
  | order(data desc, _createdAt desc) {
    "id": _id,
    titulo,
    data,
    "descricao": coalesce(descricao, ""),
    "arquivoUrl": arquivo.asset->url
  }
`;

const APOIO_QUERY = `
  *[_type == "apoioImprensa" && defined(titulo) && defined(arquivo.asset)]
  | order(titulo asc) {
    "id": _id,
    titulo,
    "descricao": coalesce(descricao, ""),
    "arquivoUrl": arquivo.asset->url
  }
`;

export async function getUltimasGaleriasImprensa(): Promise<GaleriaImprensa[]> {
    const galerias = await sanityClient.fetch<GaleriaSanity[]>(GALERIAS_QUERY);
    const ultimas: GaleriaImprensa[] = [];
    // O schema da galeria não tem data por evento. A convenção adotada é:
    // maior ano primeiro e, dentro de cada ano, últimos eventos do array primeiro.
    for (const galeria of galerias) {
        for (const evento of [...(galeria.eventos ?? [])].reverse()) {
            if (!evento.tituloEvento?.trim()) continue;
            const fotos = (evento.fotosEvento ?? []).filter(f => Boolean(f.url));
            if (!fotos.length) continue;
            const titulo = evento.tituloEvento.trim();
            ultimas.push({
                id: `${galeria._id}-${evento._key}`,
                slug: [criarSlug(titulo) || "evento", galeria.ano, evento._key].join("-"),
                titulo,
                ano: galeria.ano,
                capa: fotos[0]?.url ?? "",
                quantidadeFotos: fotos.length,
            });
            if (ultimas.length === 3) return ultimas;
        }
    }
    return ultimas;
}

export function getReleasesImprensa(): Promise<ReleaseImprensa[]> {
    return sanityClient.fetch<ReleaseImprensa[]>(RELEASES_QUERY);
}
export function getDocumentosApoioImprensa(): Promise<ApoioImprensa[]> {
    return sanityClient.fetch<ApoioImprensa[]>(APOIO_QUERY);
}

export function formatarDataRelease(data: string): string {
    const [ano, mes, dia] = data.split("-").map(Number);
    if (!ano || !mes || !dia) return data;
    return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" })
        .format(new Date(Date.UTC(ano, mes - 1, dia)));
}