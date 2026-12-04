# SIA-NP — Proyecto de Fundamentos de Ingeniería de Software

Responde siempre en español.

## Contexto del curso
- Institución: Tecnológico Nacional de México (TecNM), Instituto Tecnológico de Hermosillo (ITH)
- Carrera: Ingeniería en Sistemas Computacionales
- Materia: Fundamentos de Ingeniería de Software
- Profesora: Bettina Elisa Santa Cruz Welsh
- Grupo: S5A
- Integrantes (en este orden, en las portadas):
  - Hernández Castro José Martín
  - Moreno Ramos Adolfo
  - Olivas Villareal Andrea
  - Rivera Torres Edgardo
- Libro base: Kendall & Kendall, cap. 10 "Análisis y diseño de sistemas orientados a objetos mediante el uso de UML" (`fuentes/Analisis Orientado a Objetos.pdf`). Las páginas del libro son 281–327.

## El sistema
SIA-NP = Sistema de Inventario y Almacén para el cliente real Neumática del Pacífico.

- Stakeholders: Paulina Pérez Estrada (CEO), Lodevar Pablovich (Encargado de Almacén), Ricardo Mendoza Quintero (Auxiliar de Almacén), Karla Patricia Domínguez Rivera (Encargada de Compras).
- Requerimientos: RF1–RF20 y RNF1–RNF9 (ver ERS IEEE 830 en `fuentes/`).
- Numeración de RF: la ERS tiene dos incompatibles. En los entregables se cita la del **Apéndice C** (RF3 Movimientos, RF8 Nota de salida, RF9 Código de barras, RF13 Recepción). La de §3.2 y la Figura 2 de la ERS es distinta (RF01 Movimientos, RF12 Recepción, RF13 Reorden).
- Casos de uso: CU1–CU8. Los críticos son:
  - CU1 Registrar movimientos (RF3, RF8, RF9)
  - CU6 Recibir mercancía contra orden de compra (RF13)
  - "Críticos" es criterio del equipo; la ERS no los marca así.
- Roles de Usuario: Encargado de Almacén, Auxiliar de Almacén, Encargada de Compras, Dirección General, Administrador.

## Clases (22 en el diagrama, 14 tarjetas CRC)
- Interfaz: Interfaz → InterfazRegistroMovimientos, InterfazRecepcion
- Control: ControladorMovimientos (CU1), ControladorRecepcion (CU6)
- Entidad: Usuario, Producto, Ubicacion, Movimiento (abstracta) → Entrada, Salida, Ajuste, Devolucion; Kardex, InventarioFisico, Proveedor, OrdenDeCompra, DetalleOrden (clase de asociación OrdenDeCompra–Producto), Recepcion, Reporte → DashboardEjecutivo, BitacoraDeAuditoria
- Regla de capas: la interfaz solo habla con su controlador; el controlador habla con las entidades. Nunca interfaz → entidad.
- DetalleOrden no tiene tarjeta CRC: es la propiedad "Detalle de productos" de la tarjeta Orden de compra (hay una nota en el diagrama).

## Estado de los entregables (al 9 nov 2026)
Los 7 tienen .docx y .pdf. Cada .docx sale de su generador `scripts/docx/0N_*.js` (Node + `docx`, con la portada y los estilos comunes de `scripts/docx/comun.js`); el .pdf se obtiene con `python scripts/docx/a_pdf.py archivo.docx`. **Para corregir texto se edita el generador y se regenera; ya no se parchea el PDF.** Portada unificada (salvo CRC): Materia:, Trabajo:, Profesora:, Grupo:, Integrantes: y fecha 9 nov 2026.

| # | Entregable | Estado |
|---|---|---|
| 1 | Casos de uso y escenarios (CU1–CU8) | Corregido el 9 nov 2026: contradicciones de CU2, CU3, CU5 y CU8; CU1 y CU6 ahora confirman y después validan (como SD1/SD2), lo que renumeró sus alternos (CU1: 7a cancelar, 8a salida > existencia, 8b falta campo; CU6: 6a defectos, 7a excedente). Flujos finales resumidos en `scripts/docx/NOTAS_01.md`. |
| 2 | Diagramas de actividad | Rehechos el 9 nov 2026 desde los CU corregidos, con flujos alternos. Fuente: `scripts/actividades/definiciones.py` → `diagramas_actividad.py` genera el `.drawio` (8 páginas) y `figuras/CU*.png`. |
| 3 | Tarjetas CRC (14) | Entregado — NO modificar. El PDF es el original; el .docx (`03_crc.js`) lo replica. |
| 4 | Diagramas de secuencia CU1 y CU6 | SD1 = CU6, SD2 = CU1. El 9 nov 2026: el mensaje 6 de las figuras ya lleva los parámetros de la tabla, los alternos citados siguen la numeración nueva de los CU y la tabla de la sección 1 está corregida. Las figuras son PNG de 300 dpi en `figuras/`, recortados del PDF vectorial anterior: para cambiar una figura hay que editar ese PDF (`git show f6827ff:...`) o redibujarla. |
| 5 | Diagrama de clases | .drawio (5 páginas) generado con `scripts/`. El PDF de 13 págs. junta las págs. de Word (portada, intro y tablas) con las figuras vectoriales (págs. 3–7) del PDF de scripts. Se agregaron DashboardEjecutivo a "Tipos de clases" y una tabla de los 5 métodos que no salen de una responsabilidad CRC. `verificar_clases.py` da TODO OK. |
| 6 | Diagrama de estados (OrdenDeCompra) | Hecho el 9 nov 2026: Pendiente → Emitida → Parcialmente recibida (con autotransición) → Recibida → Cerrada; Cancelada desde Pendiente o Emitida. Fuente: `scripts/estados/diagrama_estados.py` (genera .drawio, `_figura.pdf` y .png). **Entregado el 9 nov 2026 tal cual (la imagen PNG generada por script). La consigna pedía dibujarlo en StarUML; se envió así. NO modificar.** |
| 7 | Diccionario de datos | Hecho el 11 nov 2026 con el diccionario del proyecto de Taller de BD (SQL Server, rama `claude/kind-noether-97derd`, carpeta `base-de-datos/`): 114 campos de 14 tablas, columnas Núm. consecutivo, Nombre, Descripción, Tipo, Tamaño y Entidad. Fuente: `scripts/docx/07_diccionario.js` , que lee directo de `base-de-datos/scripts/` (`metadatos_columnas.json` y `descripciones.js`). Sección 7 del explicador. |
| 8 | Diseño de salidas del sistema | Hecho el 11 nov 2026 (Kendall & Kendall cap. 11, pp. 329–357). 10 salidas (S1–S10): nota de salida, orden de compra, orden de surtido, hoja de conteo, consulta de existencias móvil, kardex, reporte de reorden, diferencias físico vs sistema, dashboard de KPIs y exportación Excel/CSV. Cada una con documentos fuente, maqueta, clasificación (tipo/tecnología) y las 10 preguntas del libro para elegir la tecnología de salida respondidas. Fuente: `scripts/docx/08_salidas.js` (maquetas hechas con `tabla`/`celda` de `comun.js`, sin figuras externas). Sección 8 del explicador (id `sal`). El 19 nov 2026 se corrigieron sus RF al Apéndice C (kardex RF4, dashboard RF17, exportación RF18, catálogo RF2, reportes operativos RF20); en el entregable 9 IE-003 pasó de RF20 a RF2 (figura re-renderizada desde `scripts/interfaces/mockups.html` a 4×). |
| 11 | Trabajo final (documento integrador) | Hecho el 1 dic 2026 según `fuentes/Rubrica del TrabajoFinal IS.pdf` (fecha en portada: 30 nov 2026). `entregables/11-trabajo-final/Trabajo_Final_SIA-NP.docx/.pdf` (135 págs.). En captura se quitan los apartados Introducción/Conclusión/Referencias de cada entregable (hay una intro por capítulo y una sola lista de referencias) y en salidas las 10 tablas de preguntas se juntan en una tabla resumen horizontal (`08_salidas.js` en modo normal da el mismo .docx). Fuente: `scripts/docx/11_final.js`, que carga los generadores 01–10 en **modo captura** (`SIA_CAPTURA=1` en `comun.js`: sin portada, sin escribir archivos, títulos dos niveles abajo y sin número) y toma secciones de `base-de-datos/scripts/gen_documento.js` (exporta sus funciones). Texto nuevo en `scripts/docx/final_textos.js` (intro, misión/visión **redactadas por el equipo como propuesta**, entrevistas resumidas del Apéndice A, problema, RU/RS, RF con equivalencia Apéndice C↔§3.2, 9 RNF, propuesta, checklist). Figuras nuevas (diagrama de CU y estructura modular) con `python3 scripts/final/diagramas_final.py` → `scripts/final/figuras/`. PDF: `python scripts/docx/a_pdf.py ...docx --indice --compacto` (actualiza el índice —Ubuntu por UNO, Windows por COM sin probar— y baja las imágenes a 150 dpi con Ghostscript: 13 MB -> 4 MB, porque el portal rechazó el PDF por tamaño). Si cambia un entregable, basta volver a correr `11_final.js`. Sección 11 del explicador (id `final`). **El 4 dic 2026 (la maestra dijo que traía mucho que no pidió) `11_final.js` genera la v2** `Trabajo_Final_SIA-NP_v2.docx/.pdf` (108 págs.): cada punto de la rúbrica con su diagrama/tabla y una descripción breve; sin valores, conclusión, referencias, equivalencia de RF ni extras de la propuesta, y `capturar(script, [títulos])` poda además notación/teoría, tablas de participantes y mensajes de secuencia, correspondencia CRC, SQL de creación, preguntas de Kendall, arquitectura y endpoints. Después (por lo que dijo la maestra en clase) se quitaron todos los pies "Figura N."/"Tabla N." (filtro `sinPies` en `11_final.js`) y las citas a la ERS y a Kendall (en `final_textos.js` y con `REEMPLAZOS` para el texto de los entregables 06 y 08). Tercera pasada (la maestra se queja de mucha descripción): descripciones de una o dos oraciones antes de cada diagrama de actividad y secuencia (`insertarTras`, imágenes un poco más chicas en modo captura en `02`/`04`), filtro `SOBRAN` de párrafos explicativos, sin transiciones en estados y salidas solo con descripción y maqueta (`08` en modo captura); 99 págs. La v1 (135 págs.) se conserva tal cual. Plazo para resubir: domingo 6 dic 2026. |

Las CRC ya están entregadas: si algo no cuadra, se corrige en el diagrama, no en las tarjetas.

## Sistema funcional (`app/`)
Prototipo para entregar en clase (lunes 23 nov 2026), no implantación real. SQL Server 2022 en Docker (`app/docker-compose.yml`, `TZ=America/Hermosillo`) con la BD del Taller + `base-de-datos/sql/04_ajustes_app.sql` (CLIENTE, NOTA_SALIDA, folios, `sp_registrar_movimiento`, `sp_registrar_recepcion`); Node/Express + `mssql` en `app/server` (rutas → controladores → entidades, como el diagrama de clases); React + Vite en `app/web` con el estilo de las maquetas IE. Arranque y usuarios: `app/README.md`; reglas para programar: `app/CONVENCIONES.md`. `bash app/db/init-docker.sh` recrea la BD limpia (ejecutar con el usuario en el grupo docker; en esta laptop vía `newgrp docker`). `npm test` en `app/server` modifica datos: recrear la BD después. Plan en `docs/PLAN_SISTEMA_REAL.md`. CU1–CU8 implementados (CU3 inventario físico y CU4 devoluciones agregados el 19 nov 2026; en CU4 la mercancía dañada no suma a la existencia y no hay ubicación de resguardo). Fuera: RF15, modo sin conexión, respaldos.

Pendientes:
- Trabajo final: misión y visión ya verificadas con la empresa (dic 2026; la v2 ya no dice que son propuesta); no hay fotos de las entrevistas (el anexo 6.2 lo aclara y usa capturas del Excel); en el diagrama de CU queda un cruce de líneas entre Dirección General y Encargada de Compras; el diagrama de actividad de CU4 manda lo dañado a una ubicación de resguardo y la app no.
- Ningún `.drawio` (actividades, clases, estados) se ha abierto en draw.io: hay que abrirlos una vez para confirmar que se ven igual que los PNG/PDF.
- Diagrama de estados ya entregado; notas por si se pregunta: T4 (cancelar una orden Emitida) y T9 (cerrar) no tienen CU propio; el diccionario de datos de la ERS usa otros estatus (Abierta/Parcial/Cerrada/Cancelada).
- Sin corregir (menores): en CU1, CU4 y CU5 la precondición dice que el producto, cliente o proveedor existe, pero un alterno trata el caso de que no exista; CU2 y CU7 registran la consulta en la bitácora, cosa que la ERS no pide; en SD1/SD2, `validarUbicacion(clave)` recibe "clave" aunque los mensajes anteriores pasan `ubicacion`; en la tabla de clases, el origen de `actualizarGraficas()` (CU7) no se comparó con el Apéndice C.

## Reglas de formato (obligatorias)
- Todo en negro: texto, líneas y bordes. Nada de azul ni encabezados de color. Relleno gris claro (#E6E6E6) solo en encabezados de clase y de tabla.
- Fuente Arial. Tamaño carta.
- Portada: logos TecNM (izquierda) e ITH (derecha), nombre de la institución, carrera, materia, trabajo, profesora, grupo, integrantes, "Hermosillo, Sonora, <fecha>".
- Sin número de página ("Página X de Y") en ningún documento.
- Complejidad de proyecto escolar, no de especificación profesional.
- Notación del libro: `objeto::Clase` en secuencias, `-` privado, `+` público, tipos y valores iniciales (`existencia: Decimal=0.0`), valores finitos entre llaves (`char{E,S,A,D}`), multiplicidades 1, 0..*, 1..*.
- Entregar en .docx y .pdf.

## Explicador animado (regla)
Cada vez que se cree o modifique un entregable (o su fuente: `scripts/docx/0N_*.js`, `definiciones.py`, `modelo_clases.py`, `diagrama_estados.py`), actualizar también la sección correspondiente del explicador:
- Editar `explicador/secciones/0N-nombre.html` para que coincida con el entregable (textos, pasos, mensajes, atributos, numeración de alternos).
- Regenerar con `bash explicador/armar.sh` (escribe `explicador/index.html`).
- La sección 7 (diccionario) se actualiza sola con `node scripts/docx/actualizar_explicador_dic.js`, que lee de `base-de-datos/scripts/` y llama a `armar.sh`.
- Seguir `explicador/BRIEF.md`. El explicador no es entregable: nunca modifica `entregables/` ni `scripts/`; si hay contradicción entre entregables, se anota, no se corrige ahí.
- Incluir los cambios del explicador en el mismo commit que el entregable.

## Herramientas
- Diagramas: draw.io (`.drawio`) editable; PlantUML con `skinparam monochrome true` si se generan por código.
- Word: Node.js + librería `docx`.
- PDF: `python scripts/docx/a_pdf.py archivo.docx [salida.pdf] [--indice] [--compacto]` (Windows: Word por COM con `docx2pdf`, serializado con candado; Ubuntu: `soffice --headless --convert-to pdf`). `npm install` en `scripts/docx` antes de correr los generadores.
- PlantUML no está disponible y no se pudo descargar: los diagramas de actividad y de estados se generan con sus propios scripts en Python, que producen el `.drawio` y el PNG/PDF.
- Cuando solo existe el PDF final (no el .docx fuente) y hay que corregir texto o tablas: `pip install pymupdf --user`, editar con `pymupdf` (redactar la región y reinsertar el texto; en Ubuntu con `/usr/share/fonts/liberation/LiberationSans-Regular.ttf`, la fuente con la que LibreOffice exportó estos PDF, y en Windows con `C:/Windows/Fonts/arial.ttf`, de métricas idénticas). Obtener las coordenadas de cada página, nunca reutilizarlas de otra, y comparar el texto contra la versión anterior. Para figuras de diagramas de secuencia sin StarUML/PlantUML disponibles: armar el diagrama a mano como SVG y convertir con `rsvg-convert`. Siempre revisar el resultado renderizando con `pdftoppm -png` antes de dar por bueno un cambio.
- Diagrama de clases: no editar a mano. `scripts/modelo_clases.py` es la fuente; `construir_drawio.py` genera el `.drawio`, `render_drawio.py` lo pasa a PDF/PNG, `actualizar_pdf_clases.py base.pdf archivo.drawio salida.pdf` arma el PDF y `verificar_clases.py archivo.drawio archivo.pdf` lo comprueba. `base.pdf` es el PDF de 7 páginas de git, no el ya generado: `git show ca4374b:entregables/05-clases/Diagrama_de_Clases_SIA-NP.pdf > base.pdf`. Solo se han probado en Windows.
- Al insertar texto con Arial en PyMuPDF, el ToUnicode sale mal (espacio como U+00A0, `=` como `æ`, `J` como `Ã`): el texto se ve bien, pero no se busca ni se copia bien. `arreglar_tounicode` en `actualizar_pdf_clases.py` lo corrige. Casos de uso y la pág. 2 de secuencias aún tienen U+00A0.
- Debe funcionar en Windows y en Ubuntu. En Windows, `soffice`, `rsvg-convert` y draw.io no vienen instalados: verificar antes de contar con ellos.

## Estructura de carpetas
Solo lo que existe hoy en `main`.
```
sia-np/
  CLAUDE.md
  assets/              logo_tecnm.png, logo_ith.png
  fuentes/             ERS_SIA-NP.pdf, Analisis Orientado a Objetos.pdf
  entregables/
    01-casos-uso/      Escenarios_Casos_de_Uso_SIA-NP_v2.docx/.pdf
    02-actividades/    Diagramas_de_Actividad_con_Carriles_SIA-NP.docx/.pdf, Diagramas_de_Actividad_SIA-NP.drawio, figuras/CU1-8.png
    03-crc/            Tarjetas_CRC_SIA-NP.docx/.pdf
    04-secuencia/      SIA-NP_Diagramas_de_Secuencia.docx/.pdf, figuras/
    05-clases/         Diagrama_de_Clases_SIA-NP.docx/.pdf, .drawio, .png
    06-estados/        Diagrama_de_Estados_SIA-NP.docx/.pdf, .drawio, .png, _figura.pdf
    07-diccionario-datos/  Diccionario_de_Datos_SIA-NP (.docx/.pdf)
    08-salidas/ 09-interfaces/ 10-componentes/
    11-trabajo-final/  Trabajo_Final_SIA-NP (.docx/.pdf): documento integrador de la rúbrica
  scripts/             generadores y verificadores del diagrama de clases (Python + PyMuPDF)
    docx/              generadores .docx (01..06_*.js), comun.js, a_pdf.py, NOTAS_01.md (node_modules ignorado en .git/info/exclude)
    actividades/       definiciones.py + diagramas_actividad.py
    estados/           diagrama_estados.py
  base-de-datos/       BD del Taller de BD (SQL Server): sql/01–04, diagramas, documento
  app/                 sistema funcional: docker-compose.yml, db/, server/ (Express), web/ (React)
  docs/                PLAN_SISTEMA_REAL.md
```
Las entrevistas y las capturas del Excel del cliente solo están resumidas en los apéndices A y B de la ERS.
