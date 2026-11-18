
import { sanityClient } from "./sanity";

// ========================================
// TIPOS
// ========================================

export type TipoParticipacao =
    | "apoiadores"
    | "redes";

export interface ApoiadorRede {
    id: string;
    nome: string;
    tipo: TipoParticipacao;
    logoUrl: string;
}

// ========================================
// CONSULTA GROQ
// ========================================

const APOIADORES_REDES_QUERY = `
    *[
        _type == "apoiadoresRedes" &&
        tipo in ["apoiadores", "redes"] &&
        defined(nome) &&
        defined(logo.asset)
    ] | order(nome asc) {
        "id": _id,
        nome,
        tipo,
        "logoUrl": logo.asset->url
    }
`;

// ========================================
// BUSCAR TODOS OS CADASTROS
// ========================================

export async function getApoiadoresRedes():
    Promise<ApoiadorRede[]> {
    return sanityClient.fetch<ApoiadorRede[]>(
        APOIADORES_REDES_QUERY
    );
}

// ========================================
// SEPARAR POR TIPO
// ========================================

export function agruparApoiadoresRedes(
    itens: ApoiadorRede[]
) {
    return {
        apoiadores: itens.filter(
            (item) => item.tipo === "apoiadores"
        ),

        redes: itens.filter(
            (item) => item.tipo === "redes"
        ),
    };
}