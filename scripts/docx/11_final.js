// Trabajo Final de Fundamentos de Ingeniería de Software (rúbrica: fuentes/Rubrica del TrabajoFinal IS.pdf).
// Junta en un solo .docx los entregables 1–10 y las secciones del documento de BD, más el contenido
// nuevo de final_textos.js. Los generadores de cada entregable se cargan en "modo captura"
// (SIA_CAPTURA=1, ver comun.js): no escriben archivos, no ponen portada y sus títulos bajan dos niveles.
//
// Uso:  node 11_final.js
//       python a_pdf.py ../../entregables/11-trabajo-final/Trabajo_Final_SIA-NP.docx --indice
const path = require("path");
const Module = require("module");

// El script de BD (base-de-datos/scripts) no tiene node_modules propio: que use el de aquí.
process.env.NODE_PATH = path.join(__dirname, "node_modules");
Module._initPaths();

const docx = require("docx");
const DocumentoReal = docx.Document;
let capturado = null;
docx.Document = class { constructor(op) { capturado = op; } };

process.env.SIA_CAPTURA = "1";
function capturar(script, quitar = []) {
  capturado = null;
  require(path.join(__dirname, script));
  if (!capturado) throw new Error("No se capturó el documento de " + script);
  return podar(capturado.sections, new Set(quitar)); // [{ properties, children }]
}
// Quita de cada entregable sus apartados propios de Introducción, Conclusión y Referencias
// (desde el título hasta el siguiente título): el trabajo final tiene una introducción por
// capítulo y una sola lista de referencias. Las secciones que quedan vacías se descartan.
const PODAR = new Set(["Introducción", "Conclusión", "Conclusiones", "Referencias"]);
// Además, cada entregable puede indicar otros apartados que la rúbrica no pide (teoría, notación,
// tablas de detalle, código SQL...): la v2 deja solo lo que pide la rúbrica.
function podar(secciones, quitar) {
  return secciones.map((s) => {
    const hijos = [];
    let saltando = false;
    for (const h of s.children) {
      if (h && h._siaTitulo) saltando = PODAR.has(h._siaTitulo.texto.trim()) || quitar.has(h._siaTitulo.texto.trim());
      if (!saltando) hijos.push(h);
    }
    return { ...s, children: hijos };
  }).filter((s) => s.children.length > 0);
}
const ENT = {
  cu: capturar("01_casos_uso.js"),
  act: capturar("02_actividades.js", ["Diagramas de actividad en carril de los casos de uso", "Notación utilizada"]),
  crc: capturar("03_crc.js"),
  sec: capturar("04_secuencia.js", ["Selección de las secuencias", "Notación utilizada", "Participantes en orden", "Métodos y parámetros"]),
  cla: capturar("05_clases.js", ["Tipos de clases", "Notación utilizada", "Correspondencia con las tarjetas CRC", "Decisiones de modelado"]),
  est: capturar("06_estados.js", ["¿Qué es un diagrama de estados?", "Notas sobre el diagrama"]),
  dic: capturar("07_diccionario.js", ["Cómo leer la tabla", "Consultas y reportes que cubre", "Observaciones"]),
  sal: capturar("08_salidas.js", ["Objetivos del diseño de la salida", "Tipos y tecnologías de salida",
    "Preguntas para elegir la tecnología de salida", "Respuestas a las preguntas por salida", "Diseño de cada salida"]),
  int: capturar("09_interfaces.js", ["Objetivos del diseño de la entrada", "Lineamientos de captura aplicados", "Relación de interfaces de entrada"]),
  com: capturar("10_componentes.js", ["Arquitectura del Sistema", "Capas de software", "Componentes de hardware", "Comunicación",
    "Componentes de Software", "Capa de Presentación", "Capa de Lógica de Negocio", "Capa de Datos",
    "Interfaces del Sistema", "Endpoints de la API REST"]),
};
const BD = require(path.join(__dirname, "..", "..", "base-de-datos", "scripts", "gen_documento.js"));
const bdMer = BD.mer().slice(0, 1); // solo el título; la explicación corta va en T.textoMer
const bdFigMer = BD.figuraHorizontal("01_modelo_entidad_relacion", "Modelo entidad-relación del SIA-NP (notación de Chen extendida)");
const bdLogico = BD.logico().slice(0, 2); // título y explicación, sin las reglas de transformación
const bdFigLog = BD.figuraHorizontal("03_diagrama_logico", "Diagrama de la base de datos lógica del SIA-NP (notación pata de gallo; en negritas los campos NOT NULL)");
const bdNormal = BD.normalizacion();
const bdFuente = BD.documentosFuente();

// A partir de aquí, contenido propio con títulos normales.
process.env.SIA_CAPTURA = "0";
docx.Document = DocumentoReal;
const C = require("./comun");
const { p, titulo, vineta, tabla, celda, imagen, pieFigura, portada, run, RAIZ } = C;
const T = require("./final_textos");
const { Paragraph, TableOfContents, PageBreak, HeadingLevel } = docx;

const FECHA = "30 de noviembre de 2026";
// v2: recortada a solo lo que pide la rúbrica (la v1, con todo, queda en git y en la carpeta).
const SALIDA = path.join(RAIZ, "entregables", "11-trabajo-final", "Trabajo_Final_SIA-NP_v2.docx");
const FIG = path.join(RAIZ, "scripts", "final", "figuras");
const J = { justificado: true };
const parrafos = (arr) => arr.map((t) => p(t, J));
const vinetas = (arr) => arr.map((t) => vineta(t));
const etiqueta = (t) => p(t, { negrita: true, antes: 120, despues: 60, conSiguiente: true });

// Propiedades de página
const pagina = (horizontal = false, margen = 1440) => ({ page: {
  size: { width: 12240, height: 15840, orientation: horizontal ? "landscape" : "portrait" },
  margin: { top: margen, bottom: margen, left: margen, right: margen },
} });
const sec = (children, horizontal = false, margen = 1440) => ({ properties: pagina(horizontal, margen), children });
// Antepone hijos (p.ej. el título del apartado) a la primera sección capturada de un entregable.
// Si el primer título del entregable traía salto de página (porque antes lo precedía su
// introducción, ya podada), se rehace sin salto para que no quede el encabezado solo.
function conEncabezado(encabezado, secciones) {
  const [primera, ...resto] = secciones;
  const hijos = [...primera.children];
  const t = hijos[0] && hijos[0]._siaTitulo;
  if (t && t.nuevaPagina) hijos[0] = titulo(t.texto, t.nivel);
  return [{ ...primera, children: [...encabezado, ...hijos] }, ...resto];
}

// ---------------- Portada e índice ----------------
const sPortada = sec(portada("Trabajo Final — Análisis y diseño del sistema", FECHA));
const sIndice = sec([
  p("Índice", { negrita: true, tam: 14, despues: 240 }),
  new TableOfContents("Índice", { hyperlink: true, headingStyleRange: "1-2" }),
]);

// ---------------- 1. Introducción y 2. Misión y visión ----------------
const sIntro = sec([
  titulo("1. Introducción", 1),
  ...parrafos(T.introduccion),
  titulo("1.1 Datos generales del cliente", 2),
  tabla([2800, 6560], [["Dato", "Descripción"], ...T.datosCliente]),
  titulo("2. Misión y visión de la empresa", 1, { nuevaPagina: true }),
  titulo("2.1 Misión", 2),
  p(T.mision, J),
  titulo("2.2 Visión", 2),
  p(T.vision, J),
  p(T.notaMisionVision, { ...J, cursiva: true, tam: 10, antes: 160 }),
]);

// ---------------- 3. Requerimientos de información ----------------
const entrevista = (e, i) => [
  titulo(`Entrevista ${i + 1}. ${e.nombre} — ${e.puesto}`, 3),
  p(`Antigüedad: ${e.antiguedad}.`),
  etiqueta("Temas tratados"),
  ...vinetas(e.temas),
  etiqueta("Lo que solicita al sistema"),
  ...vinetas(e.solicitudes),
];
const sReq = sec([
  titulo("3. Requerimientos de información", 1),
  titulo("3.1 Entrevistas", 2),
  ...parrafos(T.entrevistas.intro),
  ...T.entrevistas.lista.flatMap(entrevista),

  titulo("3.2 Definición del problema", 2, { nuevaPagina: true }),
  ...parrafos(T.problema.parrafos),
  etiqueta("Situación actual"),
  ...vinetas(T.problema.puntos),
  etiqueta("Consecuencias para la empresa"),
  ...vinetas(T.problema.consecuencias),

  titulo("3.3 Requerimientos de usuario", 2, { nuevaPagina: true }),
  ...parrafos(T.reqUsuario.intro),
  tabla([700, 1900, 5260, 1500], [["Núm.", "Usuario", "Requerimiento", "Se atiende con"], ...T.reqUsuario.filas], { tam: 9, noPartirFilas: true }),

  titulo("3.4 Requerimientos de sistema", 2, { nuevaPagina: true }),
  ...parrafos(T.reqSistema.intro),
  tabla([700, 2000, 6660], [["Núm.", "Categoría", "Descripción"], ...T.reqSistema.filas], { tam: 9, noPartirFilas: true }),

  titulo("3.5 Requerimientos funcionales", 2, { nuevaPagina: true }),
  ...parrafos(T.rf.intro),
  tabla([700, 1900, 4460, 1100, 1200], [["Núm.", "Nombre", "Descripción", "Prioridad", "Usuario"], ...T.rf.filas], { tam: 9, noPartirFilas: true }),

  titulo("3.6 Requerimientos no funcionales", 2, { nuevaPagina: true }),
  ...parrafos(T.rnf.intro),
  tabla([800, 2000, 6560], [["Núm.", "Nombre", "Descripción"], ...T.rnf.filas.map((f) => f.slice(0, 3))], { tam: 9, noPartirFilas: true }),
]);

// ---------------- 4. Análisis ----------------
// Introducción única de cada capítulo (sustituye las introducciones propias de cada entregable).
const INTRO_ANALISIS = [
  "El análisis describe qué debe hacer el sistema, sin decidir todavía cómo se construye. Parte de la propuesta de solución y la detalla con las técnicas del análisis orientado a objetos.",
  "Los casos de uso muestran qué hace cada usuario con el sistema; sus escenarios dan el flujo normal y los alternos. Los diagramas de actividad en carril muestran ese mismo flujo repartido entre el actor y el sistema. Los diagramas de secuencia, de los dos casos de uso críticos (CU1 y CU6), muestran los mensajes entre los objetos. Las tarjetas CRC reparten las responsabilidades entre las clases, y el modelo de datos (diccionario y diagrama entidad-relación) define la información que el sistema guarda.",
];
const INTRO_DISENO = [
  "El diseño decide cómo se construye el sistema a partir del análisis. El diagrama de clases formaliza las tarjetas CRC con atributos, métodos y relaciones; el diagrama de transición de estados describe el ciclo de vida de la orden de compra; y el diseño de la base de datos convierte el modelo entidad-relación en tablas normalizadas de SQL Server.",
  "Después se presentan las entradas (las pantallas de captura, con un diseño estándar), las salidas (consultas y reportes), la estructura modular del sistema y el diagrama de componentes, que muestra la arquitectura de tres capas con la que se construyó el prototipo.",
];
const sPropuesta = sec([
  titulo("4. Análisis", 1),
  ...parrafos(INTRO_ANALISIS),
  titulo("4.1 Propuesta de solución", 2),
  ...parrafos(T.propuesta.parrafos),
  etiqueta("Módulos del sistema"),
  tabla([1600, 6160, 1600], [["Módulo", "Funciones principales", "Casos de uso"], ...T.propuesta.modulos], { tam: 9 }),
]);

const sDiagCU = sec([
  titulo("4.2 Diagrama de casos de uso y escenarios", 2),
  ...parrafos(T.introCasosUso),
  imagen(path.join(FIG, "casos_uso.png"), { altoMaxPx: 560, conSiguiente: true }),
  pieFigura("Figura 4.1. Diagrama de casos de uso del SIA-NP."),
]);
const sCU = ENT.cu;

const descAct = [
  titulo("Descripción de cada diagrama", 4),
  ...Object.entries(T.descripcionesActividad).flatMap(([cu, d]) => [p([run(cu + ". ", { negrita: true }), run(d)], J)]),
];
// La introducción y la notación de 02 se quitan; las descripciones breves van en su propia página
// y después un diagrama por página.
const sAct = [sec([titulo("4.3 Diagramas de actividad en carril", 2), ...descAct]), ...conEncabezado([], ENT.act)];

// 4.4 va en su propia página: con el título encima, el pie de la figura SD1 se pasaba solo a la siguiente.
const sSec = [sec([titulo("4.4 Diagramas de secuencia", 2), ...parrafos(T.introSecuencia)]), ...conEncabezado([], ENT.sec)];
const sCRC = conEncabezado([titulo("4.5 Tarjetas CRC", 2)], ENT.crc);

const sModelo = [
  sec([
    titulo("4.6 Modelo de datos: diccionario de datos y diagrama entidad-relación", 2),
    ...parrafos(T.introModeloDatos),
  ]),
  ...conEncabezado([], ENT.dic),
  sec([...bdMer, p(T.textoMer, J)]),
  sec(bdFigMer, true, 1080),
];
// La primera sección del modelo queda casi vacía: se une con la primera del diccionario.
sModelo.splice(0, 2, { ...sModelo[1], children: [...sModelo[0].children, ...sModelo[1].children] });

// ---------------- 5. Diseño ----------------
// El diagrama de clases ocupa una página completa: el título 5.1 y su descripción van con la intro del capítulo.
const sCla = [sec([titulo("5. Diseño", 1), ...parrafos(INTRO_DISENO), titulo("5.1 Diagrama de clases", 2), ...parrafos(T.introClases)]),
  ...conEncabezado([], ENT.cla)];
const sEst = conEncabezado([titulo("5.2 Diagrama de transición de estados", 2)], ENT.est);
const sBD = [
  sec([
    titulo("5.3 Diseño de la base de datos", 2),
    ...parrafos(T.introBD),
    titulo("Esquema de la base de datos", 3),
    ...bdLogico,
  ]),
  sec(bdFigLog, true, 1080),
  sec([titulo("Base de datos normalizada", 3), ...bdNormal]),
];
const sInt = conEncabezado([titulo("5.4 Diseño de entradas e interfaces del sistema", 2)], ENT.int);
const sSal = conEncabezado([titulo("5.5 Diseño de salidas (consultas y reportes)", 2)], ENT.sal);
const sMod = sec([
  titulo("5.6 Estructura modular del sistema", 2),
  ...parrafos(T.introEstructuraModular),
  imagen(path.join(FIG, "estructura_modular.png"), { altoMaxPx: 640, conSiguiente: true }),
  pieFigura("Figura 5.1. Estructura modular del SIA-NP."),
]);
const sCom = conEncabezado([titulo("5.7 Diagrama de componentes", 2)], ENT.com);

// ---------------- 6. Anexos ----------------
const CHECK = [
  ["Portada", "1", "Portada", "Sí"],
  ["Tabla de contenido (índice)", "1", "Índice", "Sí"],
  ["Introducción y datos generales del cliente", "5", "1", "Sí"],
  ["Misión y visión de la empresa", "2", "2", "Sí"],
  ["Entrevistas", "3", "3.1", "Sí"],
  ["Definición del problema", "5", "3.2", "Sí"],
  ["Requerimientos de usuario", "2", "3.3", "Sí"],
  ["Requerimientos de sistema", "2", "3.4", "Sí"],
  ["Requerimientos funcionales", "3", "3.5", "Sí"],
  ["Requerimientos no funcionales", "3", "3.6", "Sí"],
  ["Propuesta de solución", "5", "4.1", "Sí"],
  ["Diagrama de casos de uso con tablas descriptivas del escenario", "10", "4.2", "Sí"],
  ["Diagramas de actividad en carril con descripción breve", "5", "4.3", "Sí"],
  ["Diagramas de secuencia", "5", "4.4", "Sí"],
  ["Tarjetas CRC", "5", "4.5", "Sí"],
  ["Modelo de datos: diccionario de datos y diagrama E-R", "5", "4.6", "Sí"],
  ["Diagrama de clases", "10", "5.1", "Sí"],
  ["Diagrama de transición de estados", "5", "5.2", "Sí"],
  ["Esquema de la base de datos y base de datos normalizada", "5", "5.3", "Sí"],
  ["Diseño de entradas e interfaces del sistema", "5", "5.4", "Sí"],
  ["Diseño de salidas (consultas y reportes)", "5", "5.5", "Sí"],
  ["Estructura modular del sistema", "2", "5.6", "Sí"],
  ["Diagrama de componentes", "3", "5.7", "Sí"],
  ["Anexos: documentos fuente, imágenes de entrevistas y checklist", "3", "6", "Sí"],
];
const EXCEL = [
  ["ers_excel-000.png", "Excel actual del cliente — hoja \"INV ALMACÉN\" (control principal de inventario con 454 registros)."],
  ["ers_excel-002.png", "Excel actual del cliente — hoja \"Hoja3\" (control por ubicación física: rack y caja)."],
  ["ers_excel-004.png", "Excel actual del cliente — hoja \"Hoja4\" (precios unitarios, IVA y márgenes)."],
];
const sFin = sec([
  titulo("6. Anexos", 1),
  titulo("6.1 Documentos fuente", 2),
  p("Documentos que hoy usa Neumática del Pacífico y de los que salen los datos del sistema:", J),
  tabla([2600, 4160, 2600], [["Documento", "Descripción", "Dato que aporta"], ...T.anexoDocumentosFuente], { tam: 9, noPartirFilas: true }),
  titulo("6.2 Imágenes de las entrevistas con el cliente", 2, { nuevaPagina: true }),
  p(T.notaImagenesEntrevistas, J),
  ...EXCEL.flatMap(([f, pie], i) => [
    imagen(path.join(FIG, f), { altoMaxPx: 380, conSiguiente: true }),
    pieFigura(`Figura 6.${i + 1}. ${pie}`),
  ]),
  titulo("6.3 Checklist de los entregables", 2, { nuevaPagina: true }),
  p("Relación de los puntos de la rúbrica del Trabajo Final con la sección de este documento donde se cubren:", J),
  tabla([5160, 900, 1700, 1600], [["Punto de la rúbrica", "Valor", "Sección", "Incluido"], ...CHECK], { tam: 9, noPartirFilas: true }),
]);

// ---------------- Sin pies de figura ni de tabla ----------------
// La maestra pidió quitar las "referencias de tablas": se eliminan los párrafos que empiezan con
// "Figura N." o "Tabla N." (los de pieFigura, los de los escenarios de CU y los del módulo de BD).
function textoDe(n, vistos = new Set()) {
  if (typeof n === "string") return n;
  if (n == null || typeof n !== "object" || vistos.has(n)) return "";
  vistos.add(n);
  if (Array.isArray(n)) return n.map((x) => textoDe(x, vistos)).join("");
  return n.root ? textoDe(n.root, vistos) : "";
}
const ES_PIE = /^(Figura|Tabla)(\s+[\d.]+)?\.\s/;
const sinPies = (s) => ({ ...s, children: s.children.filter((h) => !(h instanceof Paragraph && ES_PIE.test(textoDe(h).trim()))) });

// Citas a la ERS y al libro, y frases que nombran figuras o tablas, dentro de los textos de los
// entregables (salidas y estados): se cambian aquí para no tocar sus generadores.
const REEMPLAZOS = [
  [/,? ?\(Kendall,? pp?\. ?[\d–-]+\)/g, ""],
  [/, Apéndice C\)/g, ")"],
  [/^Tipo \(Kendall\)$/, "Tipo"],
  [/^La Figura 1 muestra los seis estados/, "El diagrama muestra los seis estados"],
  [/^La Tabla 1 describe cada estado/, "La siguiente tabla describe cada estado"],
  [/^La Tabla 2 lista las transiciones de la Figura 1 con el caso de uso y el requerimiento del Apéndice C de la ERS con que se relacionan/,
    "La siguiente tabla lista las transiciones del diagrama con el caso de uso y el requerimiento con que se relacionan"],
];
function reemplazar(n, vistos = new Set()) {
  if (n == null || typeof n !== "object" || vistos.has(n)) return;
  vistos.add(n);
  const arr = Array.isArray(n) ? n : n.root;
  if (!Array.isArray(arr)) return;
  arr.forEach((x, i) => {
    if (typeof x === "string") arr[i] = REEMPLAZOS.reduce((t, [re, por]) => t.replace(re, por), x);
    else reemplazar(x, vistos);
  });
}
const limpiar = (s) => { const r = sinPies(s); r.children.forEach((h) => reemplazar(h)); return r; };

// ---------------- Documento ----------------
const NEGRO = "000000";
const estilo = (n, tam) => ({ id: "Heading" + n, name: "Heading " + n, basedOn: "Normal", next: "Normal", quickFormat: true,
  run: { font: "Arial", size: tam, bold: true, color: NEGRO },
  paragraph: { outlineLevel: n - 1, keepNext: true } }); // el nivel de esquema es lo que lee la TOC
const doc = new DocumentoReal({
  creator: "Equipo Grupo S5A",
  title: "Trabajo Final SIA-NP — Fundamentos de Ingeniería de Software",
  features: { updateFields: true },
  styles: {
    default: { document: { run: { font: "Arial", size: 22, color: NEGRO } } },
    paragraphStyles: [estilo(1, 28), estilo(2, 24), estilo(3, 22), estilo(4, 22)],
  },
  sections: [
    sPortada, sIndice, sIntro, sReq,
    sPropuesta, sDiagCU, ...sCU, ...sAct, ...sSec, ...sCRC, ...sModelo,
    ...sCla, ...sEst, ...sBD, ...sInt, ...sSal, sMod, ...sCom,
    sFin,
  ].map(limpiar),
});

const fs = require("fs");
fs.mkdirSync(path.dirname(SALIDA), { recursive: true });
docx.Packer.toBuffer(doc).then((b) => { fs.writeFileSync(SALIDA, b); console.log("Escrito", SALIDA); });
