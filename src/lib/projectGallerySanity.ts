import { sanityClient } from "./sanity";

// Document types match the existing Studio schema supplied for each project.
export const projectGalleryTypes: Record<string, string> = {
  "laboratorio-de-arte-sustentavel": "laboratorioArteSustentavelGaleria",
  "em-memoria-de-mim": "emMemoriaDeMimGaleria",
  "esporte-na-comunidade": "esporteNaComunidadeGaleria",
  infanciar: "infanciarGaleria",
  "educativa-radio-web-maggu": "radioWebMagguGaleria",
  "jardim-literario-maggu": "jardimLiterarioMagguGaleria",
  "cineclube-teatro-maggu": "cineclubeTeatroMagguGaleria",
  "bora-fazer-teatro": "boraFazerTeatroGaleria",
  "teatro-escola-maggu": "teatroEscolaMagguGaleria",
};

export type ProjectGalleryMedia = {
  key: string;
  type: "foto" | "video";
  url: string;
  alt: string | null;
  position: string;
};

type GalleryDocument = {
  midias: Array<{
    _key: string;
    _type: string;
    url: string | null;
    alt?: string;
    mimeType?: string;
    hotspot?: { x: number; y: number };
  }> | null;
};

export type ProjectGallery = {
  status: "published" | "empty" | "unavailable";
  media: ProjectGalleryMedia[];
};

export const projectGalleryQuery = `*[_type == $type] | order(_updatedAt desc, _id asc)[0]{
  "midias": midias[0...10]{
    _key, _type, alt, hotspot,
    "url": asset->url,
    "mimeType": asset->mimeType
  }
}`;

export async function getProjectGallery(slug: string): Promise<ProjectGallery> {
  const type = projectGalleryTypes[slug];
  if (!type) return { status: "empty", media: [] };

  try {
    const document = await sanityClient.fetch<GalleryDocument | null>(
      projectGalleryQuery,
      { type },
      { perspective: "published", timeout: 8000 },
    );
    const media: ProjectGalleryMedia[] = [];
    for (const item of document?.midias ?? []) {
      if (!item || !item.url || !item._key || !["foto", "video"].includes(item._type)) continue;
      const url = new URL(item.url);
      if (url.protocol !== "https:" || url.hostname !== "cdn.sanity.io") continue;
      if (item._type === "video" && !item.mimeType?.startsWith("video/")) continue;
      if (item._type === "foto" && !item.mimeType?.startsWith("image/")) continue;
      if (item._type === "foto") {
        url.searchParams.set("w", "1200");
        url.searchParams.set("auto", "format");
      }
      const hotspot = item.hotspot;
      const hasHotspot = hotspot && Number.isFinite(hotspot.x) && Number.isFinite(hotspot.y);
      media.push({
        key: item._key,
        type: item._type as "foto" | "video",
        url: url.toString(),
        alt: item.alt?.trim() || null,
        position: hasHotspot ? `${Math.max(0, Math.min(1, hotspot.x)) * 100}% ${Math.max(0, Math.min(1, hotspot.y)) * 100}%` : "center",
      });
    }
    return { status: media.length ? "published" : "empty", media };
  } catch (error) {
    console.error("Não foi possível carregar a galeria do projeto", slug, error instanceof Error ? error.message : "Erro de consulta");
    return { status: "unavailable", media: [] };
  }
}
