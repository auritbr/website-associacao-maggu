
import { sanityClient } from "./sanity";

export interface OdsDocumento {
    id: string;
    titulo: string;
    arquivoUrl: string;
    nomeArquivo: string;
}

const ODS_DOCUMENTOS_QUERY = `
  *[
    _type == "ods" &&
    defined(titulo) &&
    defined(arquivo.asset)
  ] | order(titulo asc) {
    "id": _id,
    titulo,
    "arquivoUrl": arquivo.asset->url,
    "nomeArquivo": arquivo.asset->originalFilename
  }
`;

export async function getOdsDocumentos(): Promise<OdsDocumento[]> {
    return sanityClient.fetch<OdsDocumento[]>(
        ODS_DOCUMENTOS_QUERY
    );
}