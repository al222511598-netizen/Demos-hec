import { ArrowRight, MapPin, Phone } from "lucide-react";
import type { MouseEvent } from "react";
import centrifuga from "../fotos/centrifuga.webp";
import equipo from "../fotos/equipo.webp";
import laboratorio from "../fotos/laboratorio.webp";
import tomografia from "../fotos/tomografia.webp";
import ultrasonido from "../fotos/ultrasonido.webp";
import { AREAS } from "../datos";
import type { Estudio, Sucursal } from "../tipos";
import { TELEFONO, enlaceTel, montos, pesos } from "../util";

const FOTOS: Record<string, { src: string; alt: string }> = {
  clinicos: { src: centrifuga, alt: "Muestras de sangre en una centrífuga de laboratorio" },
  tomografia: { src: tomografia, alt: "Sala con equipo de tomografía" },
  ultrasonido: { src: ultrasonido, alt: "Especialista realizando un ultrasonido" }
};
const SITIO = "https://www.laboratoriomonar.com/";
const Externo = ({ ruta, children }: { ruta: string; children: string }) => <a href={SITIO + ruta} target="_blank" rel="noopener">{children}</a>;

export function Servicios({ estudios, alElegir }: { estudios: Estudio[]; alElegir: (area: string) => void }) {
  const desde = (id: string) => {
    const m = estudios.filter(e => e.area === id).flatMap(e => montos(e.costo));
    return m.length ? (new Set(m).size > 1 ? "Desde " : "") + pesos(Math.min(...m)) : "";
  };
  const enlace = (id: string) => ({ href: "#estudios", onClick: (e: MouseEvent) => { e.preventDefault(); alElegir(id); } });
  return (
    <section className="ancho servicios" id="servicios" aria-labelledby="t-servicios">
      <h2 id="t-servicios">Todos sus estudios en un mismo laboratorio</h2>
      <ul className="servicios-fotos">
        {AREAS.filter(a => FOTOS[a.id]).map(a => (
          <li key={a.id}><a {...enlace(a.id)}>
            <span className="marco"><img src={FOTOS[a.id].src} alt={FOTOS[a.id].alt} loading="lazy" /></span>
            <span className="servicio-pie"><h3>{a.nombre}</h3><b>{desde(a.id)}</b></span><p>{a.texto}</p>
          </a></li>
        ))}
      </ul>
      <ul className="servicios-lista">
        {AREAS.filter(a => !FOTOS[a.id]).map(a => (
          <li key={a.id}><a {...enlace(a.id)}><h3>{a.nombre}</h3><p>{a.texto}</p><b>{desde(a.id)}</b><ArrowRight aria-hidden="true" /></a></li>
        ))}
      </ul>
    </section>
  );
}

export const Calidad = () => (
  <section className="calidad" aria-labelledby="t-calidad">
    <div className="calidad-foto"><img src={laboratorio} width="2000" height="1334" loading="lazy" alt="Química trabajando con un microscopio" /></div>
    <div className="ancho calidad-texto">
      <h2 id="t-calidad">Un apoyo preciso para el diagnóstico de su médico</h2>
      <p>Nuestros servicios han pasado las pruebas del Programa de Aseguramiento de la Calidad para los Laboratorios (PACAL), con refrendo anual.</p>
    </div>
  </section>
);

export function Sucursales({ sucursales }: { sucursales: Sucursal[] }) {
  if (!sucursales.length) return null;
  return (
    <section className="ancho sucursales" id="sucursales" aria-labelledby="t-sucursales">
      <h2 id="t-sucursales">Encuentre su sucursal</h2>
      <ul>
        {sucursales.map((s, i) => (
          <li key={s.nombre} className={i ? "" : "matriz"}>
            <h3>{s.nombre}</h3>
            {s.direccion && <p>{s.direccion}</p>}
            <div className="suc-enlaces">
              {s.tels.map(t => <a key={t} href={enlaceTel(t)}><Phone aria-hidden="true" />{t}</a>)}
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Laboratorio Monar ${s.direccion || s.nombre}`)}`} target="_blank" rel="noopener" aria-label={`Cómo llegar a la sucursal ${s.nombre}`}><MapPin aria-hidden="true" />Cómo llegar</a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export const Nosotros = () => (
  <section className="nosotros" id="nosotros" aria-labelledby="t-nosotros">
    <div className="ancho nosotros-fila">
      <div className="nosotros-foto"><img src={equipo} width="1400" height="2099" loading="lazy" alt="Personal trabajando en un laboratorio" /></div>
      <div>
        <h2 id="t-nosotros">Al servicio de su salud</h2>
        <p className="grande">Realizamos estudios para la detección de diversas enfermedades y somos un apoyo preciso para el diagnóstico que su médico necesite hacer.</p>
        <dl>
          <div><dt>Misión</dt><dd>Un equipo humano calificado y comprometido con la satisfacción de pacientes y médicos, con tecnología de punta y precios justos, para entregar resultados confiables y oportunos.</dd></div>
          <div><dt>Visión</dt><dd>Convertirnos en el mejor laboratorio de análisis clínicos de la región, reconocido por su calidad certificada y su trato amable a pacientes y médicos.</dd></div>
        </dl>
      </div>
    </div>
  </section>
);

export const Salud = () => (
  <section className="ancho salud" aria-labelledby="t-salud">
    <h2 id="t-salud">Para cuidar su salud</h2>
    <ul>
      <li><Externo ruta="que-es-carga-glucemica-e-indice-glucemico/">¿Qué son la carga glucémica y el índice glucémico?</Externo><span>University of Illinois</span></li>
      <li><Externo ruta="7-habitos-saludables-que-nos-conducen-la-prevencion-de-la-diabetes/">7 hábitos saludables para prevenir la diabetes</Externo><span>Federación Mexicana de Diabetes</span></li>
      <li><Externo ruta="actividad-fisica-riesgo-cardiovascular/">La actividad física en niños disminuye el riesgo cardiovascular</Externo><span>Dr. David Jiménez-Pavón</span></li>
      <li><Externo ruta="consumir-grasa-exceso/">Consumir grasa en exceso provoca comer más</Externo><span>Dr. Luis A. Téllez</span></li>
    </ul>
  </section>
);

export const Pie = () => (
  <footer className="pie" id="contacto">
    <div className="ancho pie-fila">
      <div>
        <h2>¿Tiene dudas sobre su estudio?</h2>
        <p className="pie-tel"><a href={enlaceTel(TELEFONO)}>{TELEFONO}</a></p>
        <p><a href="mailto:contacto@laboratoriomonar.com">contacto@laboratoriomonar.com</a></p>
      </div>
      <ul className="pie-enlaces">
        <li><Externo ruta="tomografia-computarizada/">Cómo ver el CD de su tomografía</Externo></li>
        <li><Externo ruta="bolsa-de-trabajo/">Bolsa de trabajo</Externo></li>
        <li><Externo ruta="aviso-de-privacidad/">Aviso de privacidad</Externo></li>
      </ul>
      <p className="pie-demo">Esta página es una propuesta de rediseño y no es el sitio oficial de Laboratorio Médico Monar. El sitio oficial es <Externo ruta="">laboratoriomonar.com</Externo>. Las fotografías son de muestra (Pexels) y no corresponden a sus instalaciones ni a su personal.</p>
    </div>
  </footer>
);
