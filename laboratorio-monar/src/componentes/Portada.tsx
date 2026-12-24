import { Search } from "lucide-react";
import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import portada from "../fotos/portada.webp";
import type { Estudio } from "../tipos";
import { buscar, nombreArea, partesCosto } from "../util";

const EJEMPLOS = ["Química sanguínea", "Perfil tiroideo", "Tórax"];

export function Portada({ estudios, alBuscar }: { estudios: Estudio[]; alBuscar: (texto: string) => void }) {
  const [texto, setTexto] = useState("");
  const [abierto, setAbierto] = useState(false);
  const [activo, setActivo] = useState(-1);
  const campo = useRef<HTMLInputElement>(null);
  const sugerencias = texto.trim() ? buscar(estudios, texto).slice(0, 5) : [];
  const visible = abierto && sugerencias.length > 0;

  function ir(t: string) {
    setTexto(t); setAbierto(false); setActivo(-1);
    campo.current?.blur();
    alBuscar(t);
  }
  function teclas(e: KeyboardEvent) {
    if (e.key === "Escape") { setAbierto(false); setActivo(-1); }
    if (!visible || (e.key !== "ArrowDown" && e.key !== "ArrowUp")) return;
    e.preventDefault();
    const n = sugerencias.length;
    setActivo(a => (e.key === "ArrowDown" ? (a + 1) % n : (a <= 0 ? n : a) - 1));
  }
  function enviar(e: FormEvent) { e.preventDefault(); ir(visible && activo >= 0 ? sugerencias[activo].nombre : texto.trim()); }

  return (
    <section className="portada" id="inicio">
      <div className="portada-foto"><img src={portada} width="2000" height="1333" alt="Paciente durante una toma de sangre con una enfermera" fetchPriority="high" /></div>
      <div className="ancho portada-fila">
        <div className="portada-texto">
          <h1>Llegue a su estudio con todo claro</h1>
          <p>Consulte el costo, la preparación y el tiempo de entrega de sus análisis, rayos X, tomografía y ultrasonido.</p>
          <form className="buscador" role="search" onSubmit={enviar}>
            <label htmlFor="q">¿Qué estudio le pidieron?</label>
            <div className="campo">
              <Search aria-hidden="true" />
              <input ref={campo} id="q" type="search" role="combobox" aria-expanded={visible} aria-controls="sugerencias" aria-autocomplete="list"
                aria-activedescendant={visible && activo >= 0 ? `sug-${activo}` : undefined} autoComplete="off" autoCapitalize="none" spellCheck={false}
                enterKeyHint="search" maxLength={80} placeholder="Glucosa, tórax…" value={texto}
                onChange={e => { setTexto(e.target.value); setAbierto(true); setActivo(-1); }} onFocus={() => setAbierto(true)} onBlur={() => setAbierto(false)} onKeyDown={teclas} />
              <button className="boton" type="submit">Buscar</button>
            </div>
            <ul className="sugerencias" id="sugerencias" role="listbox" aria-label="Estudios que coinciden" hidden={!visible}>
              {sugerencias.map((s, i) => (
                <li key={s.id} id={`sug-${i}`} role="option" aria-selected={i === activo} onPointerDown={e => e.preventDefault()} onClick={() => ir(s.nombre)}>
                  <span><b>{s.nombre}</b><small>{s.prep || nombreArea(s.area)}</small></span>
                  <strong>{partesCosto(s.costo)[0].monto}</strong>
                </li>
              ))}
            </ul>
          </form>
          <p className="ejemplos"><span>Por ejemplo:</span>{EJEMPLOS.map(t => <button key={t} type="button" onClick={() => ir(t)}>{t}</button>)}</p>
        </div>
      </div>
    </section>
  );
}
