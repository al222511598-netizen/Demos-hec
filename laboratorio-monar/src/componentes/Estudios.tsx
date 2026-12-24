import { Check, Plus } from "lucide-react";
import { useEffect, useRef } from "react";
import { AREAS } from "../datos";
import type { Estudio } from "../tipos";
import { TELEFONO, buscar, enlaceTel, partesCosto, plural } from "../util";
import { Visita } from "./Visita";

export interface Filtros { q: string; area: string; hoy: boolean; libre: boolean; tope: number }
export const INICIO = 8;
const PASO = 20;
export const SIN_FILTROS: Filtros = { q: "", area: "", hoy: false, libre: false, tope: INICIO };

interface Props {
  estudios: Estudio[]; filtros: Filtros; cambiar: (f: Partial<Filtros>) => void;
  visita: Estudio[]; alternar: (id: string) => void; vaciar: () => void;
}

export function Estudios({ estudios, filtros, cambiar, visita, alternar, vaciar }: Props) {
  const { q, area, hoy, libre, tope } = filtros;
  const lista = useRef<HTMLUListElement>(null);
  const areas = useRef<HTMLDivElement>(null);
  const enfocar = useRef(-1);
  const r = buscar(estudios, q).filter(e => (!area || e.area === area) && (!hoy || e.entrega === "Mismo día") && (!libre || e.prep === "Sin preparación"));
  const faltan = r.length - tope;
  const enVisita = new Set(visita.map(e => e.id));

  useEffect(() => {
    if (enfocar.current >= 0) lista.current?.children[enfocar.current]?.querySelector("h3")?.focus({ preventScroll: true });
    enfocar.current = -1;
  }, [tope]);
  useEffect(() => {
    const caja = areas.current, el = caja?.querySelector<HTMLElement>("input:checked")?.parentElement;
    if (caja && el) caja.scrollTo({ left: el.offsetLeft - 24 });
  }, [area]);

  return (
    <section className="ancho estudios" id="estudios" aria-labelledby="t-estudios">
      <div className="cabeza"><h2 id="t-estudios">Estudios y precios</h2><p role="status">{plural(r.length)}</p></div>
      <form className="filtros" aria-label="Filtrar estudios" onSubmit={e => e.preventDefault()}>
        <div className="filtro-texto">
          <label htmlFor="q2">Buscar en la lista</label>
          <input id="q2" type="search" value={q} maxLength={200} autoComplete="off" spellCheck={false} enterKeyHint="search" placeholder="Nombre del estudio" onChange={e => cambiar({ q: e.target.value, tope: INICIO })} />
        </div>
        <fieldset className="atajos"><legend>Mostrar solo</legend>
          <label><input type="checkbox" checked={hoy} onChange={e => cambiar({ hoy: e.target.checked, tope: INICIO })} />Entrega el mismo día</label>
          <label><input type="checkbox" checked={libre} onChange={e => cambiar({ libre: e.target.checked, tope: INICIO })} />Sin preparación</label>
        </fieldset>
        <fieldset className="areas"><legend>Área</legend>
          <div ref={areas}>
            {[{ id: "", nombre: "Todas" }, ...AREAS].map(a => (
              <label key={a.id}><input type="radio" name="area" checked={area === a.id} onChange={() => cambiar({ area: a.id, tope: INICIO })} /><span>{a.nombre}</span></label>
            ))}
          </div>
        </fieldset>
      </form>
      <div className="estudios-cuerpo">
        <div>
          {r.length > 0 ? (
            <ul className="lista" ref={lista}>
              {r.slice(0, tope).map(e => {
                const dentro = enVisita.has(e.id);
                return (
                  <li key={e.id} className={dentro ? "fila dentro" : "fila"}>
                    <h3 tabIndex={-1}>{e.nombre}</h3>
                    <p className="datos"><span><b>Preparación:</b> {e.prep || "Consultar"}</span><span><b>Entrega:</b> {e.entrega || "Consultar"}</span></p>
                    <p className="costo"><span className="oculto">Costo: </span>{partesCosto(e.costo).map((p, i) => <span key={i}>{p.monto}{p.detalle && <small> {p.detalle}</small>}</span>)}</p>
                    <button type="button" className="agregar" aria-pressed={dentro} onClick={() => alternar(e.id)} aria-label={`${dentro ? "Quitar de" : "Agregar a"} mi visita: ${e.nombre}`}>
                      {dentro ? <Check aria-hidden="true" /> : <Plus aria-hidden="true" />}<span>{dentro ? "Agregado" : "Agregar"}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="vacio">
              <h3>{q ? `No encontramos «${q}» con esos filtros` : estudios.length ? "No hay estudios con esos filtros" : "La lista de estudios no está disponible"}</h3>
              <p>Es posible que sí lo realicemos aunque no aparezca en la lista. Llámenos y con gusto le atendemos.</p>
              <p className="vacio-acciones"><a className="boton" href={enlaceTel(TELEFONO)}>Llamar al {TELEFONO}</a>
                {estudios.length > 0 && <button type="button" className="boton claro" onClick={() => cambiar(SIN_FILTROS)}>Ver todos los estudios</button>}</p>
            </div>
          )}
          {faltan > 0 && <button type="button" className="boton claro mas" onClick={() => { enfocar.current = tope; cambiar({ tope: tope + PASO }); }}>Mostrar {Math.min(PASO, faltan)} más</button>}
          <p className="nota">Costos publicados en laboratoriomonar.com al 24 de diciembre de 2026. Confírmelos por teléfono antes de acudir.</p>
        </div>
        <aside className="visita" aria-label="Mi visita"><h3>Mi visita</h3><Visita estudios={visita} alQuitar={alternar} alVaciar={vaciar} /></aside>
      </div>
    </section>
  );
}
