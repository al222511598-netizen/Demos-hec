/* Solo desarrollo: ?datos=extremo | vacio | uno | mil. No entra en la versión compilada. */
import { ESTUDIOS, SUCURSALES } from "./datos";
import type { Estudio, Sucursal } from "./tipos";

const extremo: Estudio[] = ([
  ["clinicos", "Perfil Renal (Urea, Creatinina, Proteínas Totales, Albúmina, Globulina, Relación A/G, Examen General de Orina, Urocultivo y Depuración de Creatinina en Orina de 24 horas)", "Lunes, miércoles y viernes", "Se recomienda hacer esta preparación un día antes del estudio. Podrá desayunar y comer alimentos blandos el día en que se prepare, ni grasas, ni carnes rojas, ni lácteos. Asistir en ayuno y con un familiar.", "$12,450.50 (1 muestra) / $136,250.00 (5 muestras)"],
  ["clinicos", "pH", "1 h", "Ayuno", "$5"],
  ["clinicos", "Electroencefalografomielorradiculoneurografía", "35 días", "Sin preparación", "Consultar"],
  ["rayosx", "Tórax <b>AP</b> &amp; lateral 🩻", "", "", ""],
  ["ultrasonido", "Siêu âm ổ bụng / فحص الدم", "Mismo día", "Sin preparación", "$450 c/u"]
] as const).map(([area, nombre, entrega, prep, costo], i) => ({ id: "x" + i, area, nombre, entrega, prep, costo }));

const sucursales: Sucursal[] = [
  { nombre: "Fraccionamiento Residencial Lomas de San Francisco Tepojaco", direccion: "Prolongación Boulevard Licenciado Benito Juárez García Sur esquina con Avenida Constituyentes 1917, número 12450-B, local 3, planta alta, C.P. 50071, San Mateo Otzacatipan, Toluca", tels: ["722 214 8498", "722 215 6504", "722 214 3606", "722 213 0973"] },
  { nombre: "Sur", direccion: "", tels: [] }
];
const mil = Array.from({ length: 1284 }, (_, i) => ({ ...ESTUDIOS[i % ESTUDIOS.length], id: "m" + i, nombre: `${ESTUDIOS[i % ESTUDIOS.length].nombre} ${i + 1}` }));

export const CASOS: Record<string, { estudios: Estudio[]; sucursales: Sucursal[] }> = {
  extremo: { estudios: extremo, sucursales },
  vacio: { estudios: [], sucursales: [] },
  uno: { estudios: [extremo[1]], sucursales: [SUCURSALES[0]] },
  mil: { estudios: mil, sucursales: SUCURSALES }
};
export const MODOS = [["real", "Reales"], ["extremo", "Peor caso"], ["vacio", "Vacío"], ["uno", "Uno"], ["mil", "1,284"]];
