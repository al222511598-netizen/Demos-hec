import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Estudios, SIN_FILTROS, type Filtros } from "./componentes/Estudios";
import { Matraz } from "./componentes/Matraz";
import { Portada } from "./componentes/Portada";
import { Calidad, Nosotros, Pie, Salud, Servicios, Sucursales } from "./componentes/Secciones";
import { Visita } from "./componentes/Visita";
import type { Estudio, Sucursal } from "./tipos";
import { TELEFONO, enlaceTel, pesos, plural, resumir } from "./util";

gsap.registerPlugin(useGSAP, ScrollTrigger);
gsap.ticker.lagSmoothing(0);

export default function App({ estudios, sucursales }: { estudios: Estudio[]; sucursales: Sucursal[] }) {
  const [filtros, setFiltros] = useState<Filtros>(SIN_FILTROS);
  const [ids, setIds] = useState<string[]>([]);
  const [salto, setSalto] = useState(0);
  const raiz = useRef<HTMLDivElement>(null);
  const hoja = useRef<HTMLDialogElement>(null);

  const visita = ids.flatMap(id => estudios.find(e => e.id === id) ?? []);
  const resumen = resumir(visita);
  const cambiar = (f: Partial<Filtros>) => setFiltros(a => ({ ...a, ...f }));
  const alternar = (id: string) => setIds(a => (a.includes(id) ? a.filter(x => x !== id) : [...a, id]));
  const verEstudios = (f: Partial<Filtros>) => {
    setFiltros({ ...SIN_FILTROS, ...f });
    setSalto(n => n + 1);
  };

  useEffect(() => { if (!ids.length) hoja.current?.close(); }, [ids]);
  useEffect(() => { ScrollTrigger.refresh(); }, [filtros, ids.length > 0]);
  // Después de refresh(): recalcular las animaciones cancela un desplazamiento suave en curso.
  useEffect(() => { if (salto) document.getElementById("estudios")?.scrollIntoView(); }, [salto]);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".portada-foto", { clipPath: "inset(0% 0% 0% 30%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "expo.out", clearProps: "clipPath" });
      gsap.fromTo(".portada-foto img", { scale: 1.1 }, { scale: 1, duration: 1.5, ease: "expo.out" });
      gsap.fromTo(".calidad-foto", { clipPath: "inset(12% 14% 12% 14% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: ".calidad", start: "top 90%", end: "top 10%", scrub: 0.5 } });
      gsap.fromTo(".calidad-foto img", { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".calidad", start: "top bottom", end: "bottom top", scrub: 0.5 } });
    });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, { scope: raiz });

  return (
    <div ref={raiz} className={visita.length ? "con-visita" : undefined}>
      <a className="saltar" href="#contenido">Ir al contenido</a>
      <p className="franja" role="note">Propuesta de rediseño — demo no oficial</p>
      <header className="cabecera">
        <div className="ancho cabecera-fila">
          <a className="marca" href="#inicio" aria-label="Laboratorio Médico Monar, inicio"><Matraz /><span><small>Laboratorio Médico</small><b>Monar</b></span></a>
          <nav className="nav" aria-label="Principal"><a href="#estudios">Estudios<span className="solo-ancho"> y precios</span></a><a href="#servicios">Servicios</a><a href="#sucursales">Sucursales</a><a href="#nosotros">Nosotros</a></nav>
          <a className="boton oscuro" href={enlaceTel(TELEFONO)} aria-label={`Llamar al ${TELEFONO}`}><Phone aria-hidden="true" /><span>Llamar<span className="solo-ancho"> al {TELEFONO}</span></span></a>
        </div>
      </header>
      <main id="contenido">
        <Portada estudios={estudios} alBuscar={q => verEstudios({ q })} />
        <Estudios estudios={estudios} filtros={filtros} cambiar={cambiar} visita={visita} alternar={alternar} vaciar={() => setIds([])} />
        <Servicios estudios={estudios} alElegir={area => verEstudios({ area })} />
        <Calidad />
        <Sucursales sucursales={sucursales} />
        <Nosotros />
        <Salud />
      </main>
      <Pie />
      {visita.length > 0 && (
        <button type="button" className="barra-visita" onClick={() => hoja.current?.showModal()}>
          <span>Mi visita<span className="solo-ancho">: {plural(visita.length)}</span><span className="solo-celular"> ({visita.length})</span></span><b>{resumen.total ? (resumen.desde ? "Desde " : "") + pesos(resumen.total) : "Ver"}</b>
        </button>
      )}
      <dialog className="hoja" ref={hoja} aria-labelledby="t-hoja" onClick={e => { if (e.target === e.currentTarget) hoja.current?.close(); }}>
        <div className="hoja-cuerpo">
          <div className="hoja-cabeza"><h3 id="t-hoja">Mi visita</h3><button type="button" onClick={() => hoja.current?.close()} aria-label="Cerrar"><X aria-hidden="true" /></button></div>
          <Visita estudios={visita} alQuitar={alternar} alVaciar={() => setIds([])} />
        </div>
      </dialog>
    </div>
  );
}
