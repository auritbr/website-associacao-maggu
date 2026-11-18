import { sanityClient } from "./sanity";

// ========================================
// CATEGORIAS DE TRANSPARÊNCIA
// ========================================

export const categoriasTransparencia = [
  "Governança",
  "Documentos",
  "Relatórios",
  "Integridade",
  "ODS / Maggu 2030",
  "Privacidade",
  "Cadastros e Redes",
] as const;

export type CategoriaTransparencia = (typeof categoriasTransparencia)[number];

// ========================================
// TIPO DO DOCUMENTO
// ========================================

export interface DocumentoTransparencia {
  id: string;
  categoria: CategoriaTransparencia;
  titulo: string;
  arquivoUrl: string;
  nomeArquivo: string;
}

// ========================================
// CONSULTA GROQ
// ========================================

const TRANSPARENCIA_QUERY = `
    *[
        _type == "transparencia" &&
        defined(categoria) &&
        defined(titulo) &&
        defined(arquivo.asset)
    ] | order(titulo asc) {
        "id": _id,
        categoria,
        titulo,
        "arquivoUrl": arquivo.asset->url,
        "nomeArquivo": arquivo.asset->originalFilename
    }
`;

// ========================================
// LISTAR DOCUMENTOS
// ========================================

export async function getDocumentosTransparencia(): Promise<DocumentoTransparencia[]> {
  const documentos = await sanityClient.fetch<DocumentoTransparencia[]>(TRANSPARENCIA_QUERY);

  return documentos.filter(
    (documento) =>
      categoriasTransparencia.includes(documento.categoria) && Boolean(documento.arquivoUrl),
  );
}

// ========================================
// AGRUPAR POR CATEGORIA
// ========================================

export function agruparDocumentosTransparencia(
  documentos: DocumentoTransparencia[],
): Record<CategoriaTransparencia, DocumentoTransparencia[]> {
  const agrupados: Record<CategoriaTransparencia, DocumentoTransparencia[]> = {
    Governança: [],
    Documentos: [],
    Relatórios: [],
    Integridade: [],
    "ODS / Maggu 2030": [],
    Privacidade: [],
    "Cadastros e Redes": [],
  };

  for (const documento of documentos) {
    if (categoriasTransparencia.includes(documento.categoria)) {
      agrupados[documento.categoria].push(documento);
    }
  }

  return agrupados;
}
