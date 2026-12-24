import type { Area, Estudio, Sucursal } from "./tipos";

/* Datos tomados de laboratoriomonar.com el 24 de diciembre de 2026.
   Formato: nombre | entrega | preparación | costo
   M = Mismo día, A = Ayuno, N = Ninguna, S = preparación especial (se pide por teléfono) */
const FUENTE: Record<string, string> = {
clinicos: `Ácido Úrico|M|A|$50
Ácidos Grasos Libres en suero|M|A|$470
Albúmina en Orina casual|M|Primera muestra de orina de la mañana|$120
Amilasa|M|A|$150
Anticuerpos antiamibianos|4 días|A|$190
Antiestreptolisinas|Lunes, miércoles y viernes|A|$100
Antígeno prostático (PSA)|4 días|A|$270
Amiba en fresco / citología en moco fecal|M|N|$60
Baciloscopía de Expectoración|4 días|A|$50 (1 muestra) / $250 (5 muestras)
Baciloscopía de Heces|4 días|N|$50 (1 muestra) / $130 (3 muestras)
Baciloscopía de Mucosa Nasal|4 días|Sin aseo nasal|$50 (1 muestra) / $250 (5 muestras)
Baciloscopía de Orina|4 días|A|$50 (1 muestra) / $250 (5 muestras)
Baciloscopía de Herida|4 días|Aseo|$50 (1 muestra) / $250 (5 muestras)
Bilirrubinas|M|A|$120
Biometría Hemática|M|N|$100
Calcio|M|A|$70
Células L.E.|M|A|$200
Colesterol|M|A|$50
Colinesterasa|4 días|A|$230
Complemento C3, C4|4 días|A|$340 c/u
Coombs Directo|M|A|$120
Coombs Indirecto|M|A|$120
Coprocultivo|4 días|N|$350
Coprológico|M|N|$100
Coproparasitoscópico|1 día|Muestra de materia fecal, una por día|$50 (1 muestra) / $140 (3 muestras)
Creatin fosfo cinasa Total (CK)|M|A|$120
Creatinina|M|A|$50
Cuantificación de Beta Gonadotrofina|4 días|A|$295
Cultivo Bacteriológico|4 días|No estar bajo tratamiento de antibióticos|$350
Cultivo Cérvico Vaginal|4 días|No estar bajo tratamiento de antibióticos|$350
Cultivo de Exudado Faríngeo|4 días|Sin aseo bucal, ni estar bajo tratamiento de antibióticos|$350
Cultivo de Exudado Nasal|4 días|No estar bajo tratamiento de antibióticos|$350
Cultivo de Exudado Uretral|4 días|No estar bajo tratamiento de antibióticos|$350
Cultivo de Hongos|30 días|N|$350
Cultivo de Líquido Cefalorraquídeo|4 días|No estar bajo tratamiento de antibióticos|$350
Cultivo de Mycobacterium|35 días|N|$490
Curva de Tolerancia a la Glucosa|M|A|$350 (2 h) / $450 (3 h)
Depuración de Creatinina en Orina de 24 h|24 horas|Juntar toda la orina de 24 horas en un bote limpio|$120
Electrolitos Na, K, Cl|M|A|$200
Eosinófilos en Moco Nasal|M|N|$80 c/u
Espermatobioscopía|M|3 días de abstinencia sexual|$180
Espermocultivo|4 días|3 días de abstinencia sexual, ni estar bajo tratamiento de antibióticos|$350
Ex. Cérvico Vaginal|4 días|Sin aplicar medicamentos, sin sangrado y 3 días de abstinencia sexual|$350
Ex. Uretral|4 días|Sin aplicar medicamentos y 3 días de abstinencia sexual|$350
Examen General de Orina|M|Primera muestra de orina de la mañana|$50
Factor Reumatoide|M|A|$100
Fibrinógeno|M|A|$170
Fosfatasa Ácida|M|A|$190
Fosfatasa Alcalina|M|A|$100
Fosfolípidos|4 días|A|$140
Fósforo|M|A|$70
Gamma-glutamil Transpeptidasa|M|A|$90
Glucosa|M|A|$50
Glucosa Postprandial|M|A|$50
Grupo Sanguíneo y Factor Rh|M|N|$50
Hemocultivo|4 días|Presentarse en pico febril|$350
Hemoglobina Glucosilada|M|A|$350
Hierro Sérico|3 días|A|$150
Inmunoglobulinas IgA, IgG, IgM, IgE|4 días|A|$800
Investigación de Sangre Oculta|M|N|$60
Lipasa|M|A|$150
Lípidos Totales|M|A|$220
Magnesio Sérico|M|A|$100
Nitrógeno Uréico (BUN)|M|A|$50
Oxiuros, raspado perianal|M|N|$50
Papanicolaou|8 días|Sin aplicar medicamentos, sin sangrado y 3 días de abstinencia sexual|$250
Perfil Cardiaco (Tgo, Dhl, Cpk, Mb)|M|A|$380
Perfil de Lípidos|M|A|$450
Perfil Ginecológico|4 días|A|$890
Perfil Hepático|M|A|$670
Perfil Hormonal Femenino (Perfil Ginecológico y Perfil Tiroideo)|4 días|A|$1,390
Perfil Prenatal (Bh, Qs3, Gpo, Vdrl, Ego)|M|Ayuno y orina|$420
Perfil Preoperatorio (Bh, Qs3, Tp, Tpt, Gpo y Rh, Vdrl, Ego)|M|Ayuno y orina|$690
Perfil Renal (Urea, Creat, Prot Tot, Albúmina, Globulina, Rel A/G, Ego, Uro, Dep. de Creatinina)|4 días|A|$500
Perfil Reumático (Ael, Fr, Pcr, Vsg, Ex. Far, Ác. Úrico)|4 días|A|$790
Perfil Tendencia Hemorrágica (Bh, Fibrinógeno, Tp, Tpt, Ts, Tc, Plaq)|M|A|$490
Perfil Tiroideo (Tuptake, T3, T4, Yodo, Itl, Tsh)|4 días|A|$500
Proteína «C» Reactiva|M|A|$150
Proteínas Totales|M|A|$120
Prueba de Embarazo|M|N|$120 (sangre) / $100 (orina)
Pruebas Cruzadas|M|A|$160 c/u
Química Sanguínea 3|M|A|$150
Química Sanguínea 4|M|A|$200
Química Sanguínea 5|M|A|$250
Química Sanguínea 6|M|A|$320
Química Sanguínea 8|M|A|$450
Química Sanguínea 10|M|A|$480
Química Sanguínea 12|M|A|$500
Química Sanguínea 18|M|A|$550
Química Sanguínea 24|M|A|$600
Química Sanguínea 27|M|A|$650
Química Sanguínea 31|M|A|$770
Química Sanguínea 35|M|A|$820
Química Sanguínea 36|M|A|$1,020
Química Sanguínea 45|M|A|$1,590
Reacciones Febriles|M|A|$150
Relación A/G|M|A|$120
Reticulocitos|M|A|$50
Sangre Oculta en Heces|M|Muestra fecal|$720
Sedimentación Globular|M|N|$40
T. Protrombina|M|A|$80
T. Trombina|M|A|$160
T. Tromboplastina Parcial|M|A|$80
Tamiz Metabólico Neonatal|8 días|N|$400
Tamiz Metabólico Neonatal Ampliado|8 días|N|$710
Tiempo de Sangrado y Coagulación|M|A|$60
Transaminasa G. Oxalacética|M|A|$100
Transaminasa G. Pirúvica|M|A|$100
Treponema en Campo Obscuro|1 día|Sin medicamento|$150
Triglicéridos|M|A|$100
Urea|M|A|$50
Urocultivo|4 días|Primera muestra de orina de la mañana en frasco estéril|$350
V.D.R.L.|M|A|$70
V.I.H.|M|A|$280`,
rayosx: `Abdomen|M|N|$350
Columna Cervical (AP y Lateral)|M|N|$550
Columna Dorsal (AP y Lateral)|M|N|$550
Columna Lumbar (AP y Lateral)|M|S|$550
Senos Paranasales (Caldwell, Waters y Lateral de Cráneo)|M|N|$650
Serie Cráneo|M|N|$550
Tórax|M|N|$300
Tórax Óseo|M|N|$300
Colangiografía por sonda|M|N|$1,400
Colon por enema|M|S|$1,500
Flebografía|M|S|$2,500
Histerosalpingografía|M|S|$1,500
Serie Cardiaca|M|N|$1,000
Serie Esófago-Gastroduodenal|M|A|$1,500
Tránsito Intestinal|M|A|$1,500
Urografía Excretora|M|S|$1,500`,
ultrasonido: `Abdomen Inferior|M|Tomar agua|$450
Abdomen Superior|M|A|$750
Abdomen Total|M|A|$950
Endovaginal|M|N|$850
Hepato-Biliar|M|A|$600
Mamario|M|N|$500
Musculoesquelético|M|N|$1,100
Obstétrico|M|N|$450
Pancreático|M|A|$500
Pélvico|M|Tomar agua|$450
Prostático|M|Tomar agua|$400
Renal|M|A|$500
Transrectal|M|N|$950
Doppler Arterial|M|N|$1,600
Doppler Carotídeo|M|N|$1,900
Doppler Renal|M|N|$1,900
Doppler Venoso|M|N|$1,600`,
mastografia: `Bilateral|M|N|$450
Unilateral|M|N|$400`,
densitometria: `Densitometría Central Ósea (cadera y columna)|M|N|$400`,
electrocardiograma: `Electrocardiograma de 12 canales en reposo|M|N|$200`,
electroencefalograma: `Electroencefalograma convencional|Dos días|E|$1,700
Electroencefalograma con mapeo cerebral|Dos días|E|$1,900`,
espirometria: `Espirometría|M|N|$400`,
audiometria: `Audiometría Tonal|M|N|$300`
};
/* Tomografía: nombre | simple | contrastado. "$0" en el sitio original se muestra como "Consultar". */
const TOMOGRAFIA = `Abdomen Inferior|2,450|2,850
Abdomen Superior|2,450|2,850
Abdomen Total|3,750|4,150
AngioTAC Abdomen (aorta)|5,500|5,500
AngioTAC Cerebral||
Columna Cervical|2,199|2,600
Columna Dorsal|2,200|2,600
Columna Lumbar|2,200|2,600
Cráneo|1,850|2,200
Cuello|2,050|2,450
Extremidades|2,050|2,450
Macizo Facial|2,450|2,850
Oídos|2,450|2,850
Órbitas|2,050|2,450
Reconstrucción 3D||
Senos Paranasales|2,050|2,450
Tórax|2,050|2,450
UROTAC|4,100|4,500`;

export const AREAS: Area[] = ([
  ["clinicos", "Análisis clínicos", "", "Estudios de rutina y especiales."],
  ["rayosx", "Rayos X", "Rayos X: ", "Estudios simples y contrastados."],
  ["tomografia", "Tomografía", "Tomografía: ", "Tomografía axial computarizada multicorte. Resultados en película y en medios digitales."],
  ["ultrasonido", "Ultrasonido y Doppler color", "Ultrasonido: ", "Imágenes por ondas sonoras para examinar varios órganos del cuerpo."],
  ["mastografia", "Mastografía", "Mastografía ", "Recomendable a partir de los 40 años, incluso con implantes cosméticos."],
  ["densitometria", "Densitometría", "", "Mide la densidad mineral ósea de columna y cadera."],
  ["electrocardiograma", "Electrocardiograma", "", "Registra la actividad eléctrica del corazón."],
  ["electroencefalograma", "Electroencefalograma", "", "Mide la actividad eléctrica del cerebro."],
  ["espirometria", "Espirometría", "", "Estudio indoloro del aire que entra y sale de los pulmones."],
  ["audiometria", "Audiometría", "", "Evalúa la capacidad para escuchar sonidos."]
] as [string, string, string, string][]).map(([id, nombre, prefijo, texto]) => ({ id, nombre, prefijo, texto }));

const PREP: Record<string, string> = {
  A: "Ayuno", N: "Sin preparación",
  S: "Preparación especial: pida las indicaciones por teléfono antes de venir",
  E: "Requiere cita desde un día antes. Cabello limpio y seco, sin gel ni spray. Dormir a las 12:00 a.m. y despertar a las 4:00 a.m.; con diagnóstico de epilepsia, no desvelarse"
};

export const ESTUDIOS: Estudio[] = AREAS.flatMap((a): Omit<Estudio, "id">[] => {
  if (a.id === "tomografia") {
    return TOMOGRAFIA.split("\n").flatMap(l => {
      const [n, simple, contraste] = l.split("|");
      return [["simple", simple, "Sin preparación"], ["contrastada", contraste, "Ayuno y solicitud médica"]].map(([tipo, p, prep]) =>
        ({ area: a.id, nombre: `${a.prefijo}${n}, ${tipo}`, entrega: "Mismo día", prep, costo: p ? "$" + p : "Consultar" }));
    });
  }
  return FUENTE[a.id].split("\n").map(l => {
    const [n, entrega, prep, costo] = l.split("|");
    const nombre = a.prefijo.endsWith(" ") && a.id === "mastografia" ? a.prefijo + n.toLowerCase() : a.prefijo + n;
    return { area: a.id, nombre, entrega: entrega === "M" ? "Mismo día" : entrega, prep: PREP[prep] || prep, costo };
  });
}).map((e, i) => ({ ...e, id: `${e.area}-${i}` }));

export const SUCURSALES: Sucursal[] = ([
  ["Matriz", "Pino Suárez Norte 200, esquina 1° de Mayo, Col. Sta. Clara, C.P. 50060, Toluca", ["722 214 8498", "722 215 6504", "722 214 3606", "722 213 0973"]],
  ["Alfredo del Mazo", "Vía Alfredo del Mazo 534 (antes de la entrada a San Lorenzo), San Juan Buenavista, C.P. 50071, Toluca", ["722 167 2245"]],
  ["Jesús Carranza", "Jesús Carranza 1206, Moderna de la Cruz, C.P. 50180, Toluca", ["722 213 2806"]],
  ["Leyes", "Laguna Encantada esq. Leyes de Reforma, Col. Juárez", ["722 212 9062"]],
  ["Juárez", "Av. Lic. Benito Juárez García 636, San Francisco Coaxusco, C.P. 52158, Metepec", ["722 238 1691"]],
  ["Maquinita", "Av. Isidro Fabela Norte 847, Col. Los Ángeles", ["722 237 6370"]],
  ["Marinas", "Manuel Clouthier s/n, Las Marinas, Metepec", ["722 180 0436"]],
  ["Tollocan", "Paseo Tollocan Poniente 1605, Col. Nueva Oxtotitlán", ["722 278 4274"]],
  ["Valle de Bravo", "Avenida Benito Juárez 466", ["726 262 3632"]],
  ["Venustiano Carranza", "Venustiano Carranza 2422, Col. Vicente Guerrero, C.P. 50110, Toluca", ["722 210 5618"]]
] as [string, string, string[]][]).map(([nombre, direccion, tels]) => ({ nombre, direccion, tels }));
