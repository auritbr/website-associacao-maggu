
import { sanityClient } from "./sanity";

// ========================================
// HISTÓRIAS — IMPACTO & MEMÓRIA
// ========================================

export interface Historia {
    id: string;
    nome: string;
    data: string;
    texto: string;
}

const HISTORIAS_QUERY = `
    *[
        _type == "historias" &&
        defined(nome) &&
        defined(data) &&
        defined(texto)
    ] | order(data desc) {
        "id": _id,
        nome,
        data,
        texto
    }
`;

export async function getHistorias(): Promise<Historia[]> {
    const historias = await sanityClient.fetch<Historia[]>(
        HISTORIAS_QUERY
    );

    return historias;
}

// ========================================
// BANCO DE EVIDÊNCIAS
// ========================================

export interface Evidencia {
    id: string;
    titulo: string;
    tipo: string;
    iniciativa: string;
    ano: string;
    arquivoUrl: string;
    nomeArquivo: string;
}

const EVIDENCIAS_QUERY = `
    *[
        _type == "bancoEvidencias" &&
        defined(titulo) &&
        defined(tipo) &&
        defined(iniciativa) &&
        defined(ano) &&
        defined(arquivo.asset)
    ] | order(ano desc, titulo asc) {
        "id": _id,
        titulo,
        tipo,
        iniciativa,
        ano,
        "arquivoUrl": arquivo.asset->url,
        "nomeArquivo": arquivo.asset->originalFilename
    }
`;

export async function getEvidencias(): Promise<Evidencia[]> {
    const evidencias = await sanityClient.fetch<Evidencia[]>(
        EVIDENCIAS_QUERY
    );

    return evidencias;
}

// ========================================
// DOCUMENTOS DE GOVERNANÇA
// ========================================

export interface DocumentoGovernanca {
    id: string;
    categoria: string;
    titulo: string;
    arquivoUrl: string;
    nomeArquivo: string;
}

const GOVERNANCA_QUERY = `
    *[
        _type == "documentosGovernanca" &&
        defined(categoria) &&
        defined(titulo) &&
        defined(arquivo.asset)
    ] | order(categoria asc, titulo asc) {
        "id": _id,
        categoria,
        titulo,
        "arquivoUrl": arquivo.asset->url,
        "nomeArquivo": arquivo.asset->originalFilename
    }
`;

export async function getDocumentosGovernanca(): Promise<
    DocumentoGovernanca[]
> {
    const documentos = await sanityClient.fetch<
        DocumentoGovernanca[]
    >(GOVERNANCA_QUERY);

    return documentos;
}