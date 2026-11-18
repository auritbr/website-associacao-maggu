
import { sanityClient } from "./sanity";

// ========================================
// TIPOS
// ========================================

export type PlataformaPodcastVideo =
    | "youtube"
    | "spotify";

export interface PodcastVideo {
    id: string;
    nome: string;
    plataforma: PlataformaPodcastVideo;
    link: string;
}

// ========================================
// CONSULTA GROQ
// ========================================

const PODCAST_VIDEO_QUERY = `
    *[
        _type == "podcastVideo" &&
        defined(nome) &&
        defined(plataforma) &&
        defined(link)
    ] | order(_createdAt desc) {
        "id": _id,
        nome,
        plataforma,
        link
    }
`;

// ========================================
// BUSCAR CONTEÚDOS
// ========================================

export async function getPodcastVideos():
    Promise<PodcastVideo[]> {
    return sanityClient.fetch<PodcastVideo[]>(
        PODCAST_VIDEO_QUERY
    );
}