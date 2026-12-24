import { AREAS } from "./datos";
import type { Estudio } from "./tipos";

export const TELEFONO = "722 214 8498";
export const enlaceTel = (t: string) => "tel:+52" + t.replace(/\D/g, "");
export const pesos = (n: number) => "$" + n.toLocaleString("es-MX", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
export const plural = (n: number) => (n === 1 ? "1 estudio" : `${n.toLocaleString("es-MX")} estudios`);
export const nombreArea = (id: string) => AREAS.find(a => a.id === id)?.nombre ?? "";

export const normal = (t: string) =>
  t.normalize("NFD").replace(/[\u0300-\u036f.]/g, "").toLowerCase().replace(/\s+/g, " ").trim();

/** «$50 (1 muestra) / $250 (5 muestras)» → [{ monto: "$50", detalle: "1 muestra" }, …] */
export function partesCosto(costo: string) {
  return (costo || "Consultar").split(" / ").map(parte => {
    const [, monto = parte, detalle = ""] = parte.match(/^(\S+)\s*\(?(.*?)\)?$/) ?? [];
    return { monto, detalle };
  });
}
export const montos = (costo: string) =>
  (costo.match(/\$[\d,.]+/g) ?? []).map(m => Number(m.slice(1).replace(/,/g, "")));

export function buscar(lista: Estudio[], texto: string) {
  const palabras = normal(texto).split(" ").filter(Boolean);
  return lista.filter(e => {
    const clave = normal(`${e.nombre} ${nombreArea(e.area)}`);
    return palabras.every(p => clave.includes(p));
  });
}

export interface Resumen { total: number; desde: boolean; porConsultar: number; preparaciones: [string, Estudio[]][] }
export function resumir(estudios: Estudio[]): Resumen {
  const grupos = new Map<string, Estudio[]>();
  let total = 0, desde = false, porConsultar = 0;
  for (const e of estudios) {
    const m = montos(e.costo);
    if (m.length) total += Math.min(...m); else porConsultar++;
    if (m.length > 1 || partesCosto(e.costo).some(p => p.detalle)) desde = true;
    const prep = e.prep || "Consultar";
    grupos.set(prep, [...(grupos.get(prep) ?? []), e]);
  }
  return { total, desde, porConsultar, preparaciones: [...grupos] };
}
