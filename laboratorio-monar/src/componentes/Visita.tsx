import { Phone, X } from "lucide-react";
import type { Estudio } from "../tipos";
import { TELEFONO, enlaceTel, partesCosto, pesos, plural, resumir } from "../util";

interface Props { estudios: Estudio[]; alQuitar: (id: string) => void; alVaciar: () => void }

export function Visita({ estudios, alQuitar, alVaciar }: Props) {
  const r = resumir(estudios);
  if (!estudios.length) {
    return <div className="visita-vacia"><p>Agregue los estudios de su orden médica. Aquí verá cuánto suman y cómo prepararse.</p></div>;
  }
  return (
    <>
      <ul className="visita-lista">
        {estudios.map(e => (
          <li key={e.id}>
            <span>{e.nombre}</span><b>{partesCosto(e.costo)[0].monto}</b>
            <button type="button" onClick={() => alQuitar(e.id)} aria-label={`Quitar ${e.nombre}`}><X aria-hidden="true" /></button>
          </li>
        ))}
      </ul>
      <div className="visita-total" role="status">
        <span>{r.desde ? "Total desde" : "Total"}</span><strong>{r.total ? pesos(r.total) : "Consultar"}</strong>
        {r.porConsultar > 0 && r.total > 0 && <small>Falta sumar {plural(r.porConsultar)} con costo por consultar.</small>}
      </div>
      <h4>Cómo prepararse</h4>
      <dl className="visita-prep">
        {r.preparaciones.map(([prep, lista]) => (
          <div key={prep}><dt>{prep}</dt><dd>{lista.map(e => e.nombre).join(", ")}</dd></div>
        ))}
      </dl>
      <div className="visita-acciones">
        <a className="boton" href={enlaceTel(TELEFONO)}><Phone aria-hidden="true" />Confirmar por teléfono</a>
        <button type="button" className="texto" onClick={alVaciar}>Vaciar lista</button>
      </div>
    </>
  );
}
