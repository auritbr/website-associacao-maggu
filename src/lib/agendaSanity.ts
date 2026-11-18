
import { sanityClient } from "./sanity";

export interface AgendaEvento {
    id: string;
    title: string;
    slug: string;
    category: string;
    date: string;
    time: string;
    location: string;
    description: string;
    summary: string;
    image?: string | null;
    registrationUrl?: string | null;
    ageRange?: string | null;
    accessibility?: string | null;
    guidelines?: string[];
    relatedProject?: string | null;
}

interface SanityAgendaEvento {
    _id: string;
    nome: string;
    slug: string;
    categoria: string;
    data: string;
    horario: string;
    local: string;
    descricao: string;
    image?: string | null;
    registrationUrl?: string | null;
    ageRange?: string | null;
    accessibility?: string | null;
    guidelines?: string[];
    relatedProject?: string | null;
}

const AGENDA_EVENTO_QUERY = `
  *[
    _type == "agenda" &&
    slug.current == $slug
  ][0] {
    _id,
    nome,
    "slug": slug.current,
    categoria,
    data,
    horario,
    local,
    descricao,
    "image": imagem.asset->url,
    registrationUrl,
    ageRange,
    accessibility,
    guidelines,
    relatedProject
  }
`;

const AGENDA_LISTA_QUERY = `
  *[
    _type == "agenda" &&
    defined(slug.current)
  ] | order(data asc) {
    _id,
    nome,
    "slug": slug.current,
    categoria,
    data,
    horario,
    local,
    descricao,
    "image": imagem.asset->url
  }
`;

function mapearEvento(
    evento: SanityAgendaEvento
): AgendaEvento {
    return {
        id: evento._id,
        title: evento.nome,
        slug: evento.slug,
        category: evento.categoria,
        date: evento.data,
        time: evento.horario,
        location: evento.local,
        description: evento.descricao,
        summary: evento.descricao,
        image: evento.image ?? null,
        registrationUrl: evento.registrationUrl ?? null,
        ageRange: evento.ageRange ?? null,
        accessibility: evento.accessibility ?? null,
        guidelines: evento.guidelines ?? [],
        relatedProject: evento.relatedProject ?? null,
    };
}

export async function getEventBySlug(
    slug: string
): Promise<AgendaEvento | null> {
    const evento =
        await sanityClient.fetch<SanityAgendaEvento | null>(
            AGENDA_EVENTO_QUERY,
            { slug }
        );

    if (!evento) return null;

    return mapearEvento(evento);
}

export async function getAgendaEvents(): Promise<
    AgendaEvento[]
> {
    const eventos =
        await sanityClient.fetch<SanityAgendaEvento[]>(
            AGENDA_LISTA_QUERY
        );

    return eventos.map(mapearEvento);
}

export function formatEventDate(
    date: string
): string {
    if (!date) return "";

    const [ano, mes, dia] = date.split("-").map(Number);

    if (!ano || !mes || !dia) return date;

    return new Intl.DateTimeFormat("pt-BR", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    }).format(
        new Date(Date.UTC(ano, mes - 1, dia))
    );
}