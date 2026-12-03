// Solo se guardan preferencias visuales locales, con autorización explícita.
export const CLAVE_PREFERENCIAS = 'nexus-lab-preferencias-v2';
export interface Preferencias { titulo: string; temaId: string; }
export function interpretarPreferencias(raw: string | null, temas: readonly string[]): Preferencias | null {
  if (!raw) return null;
  try {
    const obj = JSON.parse(raw) as unknown;
    if (!obj || typeof obj !== 'object') return null;
    const { titulo, temaId } = obj as Partial<Preferencias>;
    if (typeof titulo !== 'string' || titulo.length > 42 || typeof temaId !== 'string' || !temas.includes(temaId)) return null;
    return { titulo, temaId };
  } catch { return null; }
}
