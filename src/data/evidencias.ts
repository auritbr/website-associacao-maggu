// Presentation contract; records are supplied by the published Sanity query.
export const ALL_EVIDENCES = "Todos";
export const evidenceTypes = [
  "Certificados",
  "Declarações",
  "Registros",
  "Programas",
  "Publicações",
  "Matérias",
  "Relatórios de atividades",
  "Materiais gráficos",
  "Fotografias",
  "Recortes de imprensa",
  "Registros históricos",
  "Outros documentos comprobatórios",
];
export type Evidence = {
  id: string;
  title: string;
  type: string;
  initiative: string;
  year?: string | number;
  date?: string;
  context?: string;
  url: string;
  published: boolean;
};
export type EvidenceState = { type: string; initiative: string; year: string; page: number };
export type EvidenceAction =
  { field: "type" | "initiative" | "year"; value: string } | { page: number };
export const initialEvidenceState: EvidenceState = {
  type: ALL_EVIDENCES,
  initiative: ALL_EVIDENCES,
  year: ALL_EVIDENCES,
  page: 1,
};
export function evidenceReducer(state: EvidenceState, action: EvidenceAction): EvidenceState {
  if ("field" in action) return { ...state, [action.field]: action.value, page: 1 };
  return { ...state, page: Math.max(1, Math.floor(action.page) || 1) };
}
export function publishedEvidences(items: Evidence[]) {
  return items.filter((item) => item.published && item.title.trim() && item.url?.trim());
}
export function getEvidencePage(items: Evidence[], state: EvidenceState, requestedPage: number) {
  const filtered = publishedEvidences(items).filter(
    (item) =>
      (state.type === ALL_EVIDENCES || item.type === state.type) &&
      (state.initiative === ALL_EVIDENCES || item.initiative === state.initiative) &&
      (state.year === ALL_EVIDENCES || String(item.year) === state.year),
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / 3));
  const page = Math.min(totalPages, Math.max(1, Math.floor(requestedPage) || 1));
  return { items: filtered.slice((page - 1) * 3, page * 3), page, totalPages };
}
