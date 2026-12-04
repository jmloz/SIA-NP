// Textos nuevos del Trabajo Final de Fundamentos de Ingeniería de Software (solo datos).
// Fuentes: ERS_SIA-NP.pdf (numeración de RF del Apéndice C), Proyecto_BD_Parte_I_SIA-NP.pdf,
// docs/PLAN_SISTEMA_REAL.md, app/README.md y entregable 10 (componentes).
// Misión y visión: redactadas por el equipo y verificadas con la empresa (dic 2026).

module.exports = {
  introduccion: [
    "La materia de Fundamentos de Ingeniería de Software tiene como propósito que el estudiante aplique las etapas básicas para construir un sistema de software: obtener los requerimientos del cliente, analizarlos y diseñar una solución, documentada con el enfoque orientado a objetos y UML del libro de Kendall y Kendall.",
    "El cliente es Neumática del Pacífico, empresa de Hermosillo, Sonora, que vende refacciones y accesorios neumáticos y hoy controla su inventario con un libro de remisiones y hojas de Excel. Para ella se propone el Sistema de Inventario y Almacén (SIA-NP).",
    "El documento presenta los requerimientos de información, el análisis y el diseño del sistema, y al final los anexos.",
  ],

  datosCliente: [
    ["Nombre de la empresa", "Neumática del Pacífico"],
    ["Giro", "Comercialización de piezas, refacciones y accesorios neumáticos"],
    ["Ubicación", "Hermosillo, Sonora. A largo plazo se contempla abrir una sucursal en Guaymas"],
    ["Productos que maneja", "Mangueras, racores, válvulas, electroválvulas, cilindros, unidades FRL, compresores, manómetros y lubricantes; alrededor de 1,200 productos diferentes"],
    ["Proveedores", "Cerca de 35 proveedores activos, locales, nacionales y de importación"],
    ["Horario de operación", "De lunes a sábado; el sábado es medio turno, de 8:00 a 13:00"],
    ["Control actual del inventario", "Libro físico de remisiones y archivo de Excel que se actualiza al final del día"],
    ["Patrocinadora del proyecto", "Paulina Pérez Estrada, CEO (Dirección General)"],
    ["Encargado de Almacén", "Lodevar Pablovich"],
    ["Auxiliar de Almacén", "Ricardo Mendoza Quintero"],
    ["Encargada de Compras", "Karla Patricia Domínguez Rivera"],
  ],

  mision: "Abastecer a la industria de Hermosillo y de la región con refacciones y accesorios neumáticos de calidad, disponibles cuando el cliente los necesita, mediante un manejo confiable del inventario y una relación de largo plazo con nuestros proveedores.",
  vision: "Ser la comercializadora de refacciones neumáticas de referencia en Sonora por la confiabilidad de su inventario y la rapidez de su servicio, con la capacidad de crecer a nuevas sucursales como la de Guaymas sin perder el control de su existencia.",
  valores: [
    ["Confiabilidad", "Lo que el sistema dice que hay en el almacén debe ser lo que hay físicamente."],
    ["Servicio al cliente", "Atender rápido y con el producto correcto, sin hacer esperar al mostrador."],
    ["Honestidad y trazabilidad", "Cada movimiento queda registrado con su responsable, fecha y documento de origen."],
    ["Trabajo en equipo", "Almacén, compras y dirección trabajan con la misma información."],
    ["Mejora continua", "Reducir errores y pérdidas revisando de forma periódica los procesos y el inventario."],
  ],

  entrevistas: {
    intro: [
      "Los requerimientos se obtuvieron mediante entrevistas con los cuatro usuarios clave de Neumática del Pacífico, realizadas en mayo de 2026. De cada entrevista se presenta el puesto, la antigüedad en la empresa, los temas tratados y lo que la persona solicita al sistema.",
    ],
    lista: [
      {
        nombre: "Lodevar Pablovich",
        puesto: "Encargado de Almacén",
        antiguedad: "8 años en la empresa",
        temas: [
          "El control actual se lleva en un libro físico de remisiones y en un Excel que se actualiza al final del día.",
          "Maneja aproximadamente 1,200 productos diferentes.",
          "El problema más grave es vender mercancía que el sistema dice tener y que no está físicamente.",
          "Resumió su expectativa en una sola palabra: \"confiabilidad\".",
        ],
        solicitudes: [
          "Lectura por código de barras.",
          "Que se muestren las ubicaciones físicas de los productos.",
          "Un kardex confiable.",
        ],
      },
      {
        nombre: "Ricardo Mendoza Quintero",
        puesto: "Auxiliar de Almacén",
        antiguedad: "2 años en la empresa",
        temas: [
          "Recibe órdenes de surtido impresas que a veces son ilegibles.",
          "Confunde piezas similares, como racores de distintos diámetros o mangueras del mismo color.",
        ],
        solicitudes: [
          "Imagen del producto en pantalla.",
          "Una interfaz simple, tipo app.",
          "Pistola escáner.",
          "Que el mantenimiento del sistema se haga en domingo y no en sábado.",
        ],
      },
      {
        nombre: "Karla Patricia Domínguez Rivera",
        puesto: "Encargada de Compras",
        antiguedad: "5 años en la empresa",
        temas: [
          "Gestiona aproximadamente 35 proveedores activos, locales, nacionales y de importación.",
          "Hoy las órdenes de compra se elaboran en Word con una plantilla manual.",
        ],
        solicitudes: [
          "Comparativo de precios entre proveedores.",
          "Registro del lead time (tiempo de entrega) de cada proveedor.",
          "Cálculo del landed cost para las compras de importación.",
          "Órdenes de compra en formato corporativo generadas desde el sistema.",
        ],
      },
      {
        nombre: "Paulina Pérez Estrada",
        puesto: "CEO (Dirección General)",
        antiguedad: "10 años en la empresa",
        temas: [
          "Estima pérdidas del 8 al 10 % del margen anual por inventarios mal controlados.",
          "Quiere reducir la diferencia entre el inventario físico y el del sistema, del 5 % actual a menos del 1 %.",
          "Acepta que la integración directa con CONTPAQi y con un PAC quede para una segunda fase.",
        ],
        solicitudes: [
          "Dashboard ejecutivo.",
          "Exportación a Excel y CSV para CONTPAQi.",
          "Seguridad con cuentas individuales.",
          "Respaldos automáticos.",
        ],
      },
    ],
    conclusion: [
      "Las cuatro entrevistas coinciden en un punto: la información del inventario no es confiable y eso afecta a toda la empresa, desde el almacén hasta la dirección. El almacén pide herramientas para capturar y localizar mercancía sin errores, compras pide dejar de trabajar con plantillas manuales y dirección pide indicadores y control.",
      "Estas solicitudes se convirtieron en los requerimientos de usuario (RU) de la sección siguiente y, de ahí, en los requerimientos funcionales y no funcionales del sistema.",
    ],
  },

  problema: {
    parrafos: [
      "Neumática del Pacífico controla su inventario con un libro de remisiones y un Excel que se actualiza al final del día, por lo que la existencia registrada no coincide con la mercancía del almacén y se venden productos que no hay.",
    ],
    puntos: [
      "La diferencia entre el inventario físico y el del sistema es de alrededor del 5 %, con pérdidas estimadas del 8 al 10 % del margen anual.",
      "Muchos productos no tienen ubicación registrada y encontrarlos depende de la memoria del personal.",
      "No hay kardex ni bitácora: no se sabe quién hizo cada movimiento ni cuándo.",
      "Las órdenes de compra se hacen en Word y la recepción no queda ligada a la orden.",
      "Las órdenes de surtido a veces son ilegibles y se confunden piezas parecidas.",
    ],
  },

  reqUsuario: {
    intro: [
      "Los requerimientos de usuario son las necesidades expresadas en el lenguaje de cada usuario, tomadas de las entrevistas; cada uno indica los requerimientos funcionales (RF) que lo atienden.",
    ],
    filas: [
      ["RU1", "Encargado de Almacén", "Quiero que lo que el sistema dice que hay en el almacén sea lo que hay físicamente, para no vender mercancía que no tengo.", "RF3, RF6, RF19"],
      ["RU2", "Encargado de Almacén", "Quiero registrar las entradas y salidas con su documento de referencia y que la existencia se actualice de inmediato.", "RF3, RF8"],
      ["RU3", "Encargado de Almacén", "Quiero consultar el kardex de un producto para saber qué le pasó y quién lo hizo.", "RF4, RF19"],
      ["RU4", "Encargado de Almacén", "Quiero ver en qué parte del almacén está cada producto.", "RF5, RF2"],
      ["RU5", "Encargado de Almacén", "Quiero hacer conteos de inventario y que el sistema me diga las diferencias con la existencia registrada.", "RF6, RF20"],
      ["RU6", "Encargado de Almacén", "Quiero registrar las devoluciones de clientes sin usar el formato en papel.", "RF7"],
      ["RU7", "Auxiliar de Almacén", "Quiero órdenes de surtido legibles y notas de salida con folio.", "RF8"],
      ["RU8", "Auxiliar de Almacén", "Quiero capturar los productos con una pistola de código de barras.", "RF9"],
      ["RU9", "Auxiliar de Almacén", "Quiero ver la foto del producto en una pantalla sencilla, desde la tablet o el teléfono, para no confundir piezas parecidas.", "RF10"],
      ["RU10", "Auxiliar de Almacén", "Quiero que el mantenimiento del sistema se haga en domingo y no en sábado.", "RNF5"],
      ["RU11", "Encargada de Compras", "Quiero tener a mis proveedores con su tiempo de entrega y sus precios, y poder comparar precios entre ellos.", "RF11, RF16"],
      ["RU12", "Encargada de Compras", "Quiero generar las órdenes de compra en formato corporativo con folio, sin usar la plantilla de Word.", "RF12"],
      ["RU13", "Encargada de Compras", "Quiero registrar lo que llega contra la orden de compra, aunque sea una entrega parcial.", "RF13"],
      ["RU14", "Encargada de Compras", "Quiero que el sistema me sugiera cuándo y cuánto comprar.", "RF14"],
      ["RU15", "Encargada de Compras", "Quiero calcular el costo real de lo que importo (aduana, flete y tipo de cambio).", "RF15"],
      ["RU16", "Dirección General", "Quiero un tablero con indicadores semanales y mensuales para tomar decisiones.", "RF17"],
      ["RU17", "Dirección General", "Quiero exportar la información a Excel y CSV para trabajarla en CONTPAQi.", "RF18"],
      ["RU18", "Dirección General", "Quiero que cada usuario tenga su cuenta y que quede registro de lo que hace cada quien.", "RF1, RF19"],
      ["RU19", "Dirección General", "Quiero reducir la diferencia entre el inventario físico y el del sistema del 5 % a menos del 1 %.", "RF3, RF6, RF20"],
    ],
  },

  reqSistema: {
    intro: [
      "Los requerimientos de sistema describen las condiciones técnicas bajo las cuales debe construirse y operar el SIA-NP: plataforma, hardware, software, comunicación y restricciones.",
    ],
    filas: [
      ["RS1", "Plataforma", "El sistema será una aplicación web independiente, hecha a la medida, que sustituye el control en libros físicos y hojas de cálculo."],
      ["RS2", "Arquitectura", "Arquitectura cliente/servidor con base de datos relacional, independiente del sistema operativo del cliente."],
      ["RS3", "Navegador", "Debe funcionar en Google Chrome, Mozilla Firefox o Microsoft Edge actualizados, con diseño responsivo para PC, tablet y teléfono."],
      ["RS4", "Sistema operativo del cliente", "Windows 10 o superior, Android, iOS o cualquier sistema actualizado que soporte un navegador moderno."],
      ["RS5", "Equipo mínimo", "Procesador de 2.0 GHz o superior, 4 GB de RAM o más y, en el servidor, 50 GB de disco disponibles."],
      ["RS6", "Base de datos", "Sistema gestor de base de datos relacional en el servidor: Microsoft SQL Server 2022."],
      ["RS7", "Servidor de aplicaciones", "Servidor de aplicaciones web con la lógica del sistema: Node.js con Express."],
      ["RS8", "Comunicación", "Comunicación cliente-servidor por red local o internet mediante HTTPS."],
      ["RS9", "Red", "Conexión a internet o red local en todos los puestos de uso."],
      ["RS10", "Lector de código de barras", "Pistola USB o Bluetooth en modo HID (emula un teclado) para mostrador, recepción, surtido y conteos, sin software del fabricante."],
      ["RS11", "Dispositivos móviles", "Tablet o teléfono con cámara o lector Bluetooth para consultas, conteos y registro de movimientos en el piso del almacén."],
      ["RS12", "Impresión", "Impresora local (USB o red, blanco y negro es suficiente) para notas de salida, órdenes de surtido y órdenes de compra."],
      ["RS13", "Captura de datos", "Teclado y mouse en las áreas de almacén, compras y dirección."],
      ["RS14", "Intercambio de archivos", "Exportación en formatos abiertos (CSV y XLSX) para CONTPAQi y para el PAC en la primera fase."],
      ["RS15", "Ambientes", "Ambiente de pruebas separado del productivo, para capacitar al personal y validar cambios antes de liberarlos."],
      ["RS16", "Fuera de la primera versión", "Integración directa con CONTPAQi y con un PAC para CFDI 4.0, que se abordarán en una segunda fase."],
    ],
  },

  rf: {
    intro: [
      "Se presentan los 20 requerimientos funcionales del sistema (RF1 a RF20) con su descripción, su prioridad y el usuario que lo solicita.",
      "Prioridad: Alta/Esencial es necesaria para que otros requisitos funcionen; Media/Deseado es importante pero puede esperar.",
    ],
    filas: [
      ["RF1", "Autenticación y permisos por rol", "El sistema requerirá inicio de sesión con cuenta individual y administrará los roles (Encargado de Almacén, Auxiliar, Compras, Vendedor, Dirección, Administrador), cada uno con permisos diferenciados por módulo y operación.", "Alta/Esencial", "Todos los usuarios"],
      ["RF2", "Catálogo de productos", "El sistema administrará el catálogo de productos (aproximadamente 1,200 SKU) con código interno, código de proveedor, descripción, familia, unidad de medida, imagen, ubicación, mínimo, máximo y atributos para identificar productos equivalentes entre fabricantes.", "Alta/Esencial", "Todos los usuarios"],
      ["RF3", "Registro de movimientos de entrada y salida", "Permite al encargado de almacén registrar las entradas con referencia a la nota de remisión o factura del proveedor, y las salidas con referencia a la orden de venta o vale interno. Cada movimiento actualiza la existencia de forma inmediata.", "Alta/Esencial", "Encargado de Almacén"],
      ["RF4", "Consulta de existencias y kardex", "Permite consultar en cualquier momento la existencia actual de cada producto y su historial cronológico de movimientos (kardex), con entradas, salidas, ajustes y devoluciones, con fecha, usuario y documento de origen.", "Alta/Esencial", "Encargado de Almacén"],
      ["RF5", "Ubicaciones físicas del almacén", "Permite administrar la estructura física del almacén (pasillos A, B y C; anaqueles 1 al 8; tres niveles; patio techado para compresores) y asociar cada producto a una ubicación específica, mostrándola en las consultas.", "Alta/Esencial", "Encargado de Almacén"],
      ["RF6", "Inventario físico cíclico y completo", "Permite realizar conteos parciales por familia de producto (mensuales) y conteos completos (semestrales), generando hojas de conteo, capturando lo encontrado y calculando las diferencias contra la existencia del sistema.", "Alta/Esencial", "Encargado de Almacén"],
      ["RF7", "Devoluciones de cliente", "Permite registrar las devoluciones de cliente en lugar del formato físico actual: se captura la devolución, se registra la validación del estado físico y se genera automáticamente el movimiento de entrada por devolución.", "Alta/Esencial", "Encargado de Almacén"],
      ["RF8", "Orden de surtido y nota de salida", "Genera e imprime hojas de surtido legibles, en formato estandarizado, a partir de los pedidos de los vendedores, y emite la nota de salida con folio consecutivo, datos del cliente, productos surtidos y espacios para firma y sello.", "Alta/Esencial", "Auxiliar de Almacén"],
      ["RF9", "Lectura por código de barras", "Soporta la captura y validación de productos con pistola lectora de códigos de barras (USB o Bluetooth) en recepciones, surtidos y conteos, para reducir errores en pedidos grandes con piezas visualmente similares.", "Alta/Esencial", "Auxiliar de Almacén"],
      ["RF10", "Acceso móvil con imagen de producto", "Permite operar el sistema desde tablet o teléfono mientras el auxiliar recorre los pasillos, mostrando la fotografía del producto en las pantallas de búsqueda y surtido para evitar confusiones entre productos de nombres técnicos similares.", "Alta/Esencial", "Auxiliar de Almacén"],
      ["RF11", "Gestión de proveedores y precios", "Permite administrar los proveedores activos (aproximadamente 35) con su clasificación (local, nacional o importación), tiempo de entrega y listas de precios por producto y por volumen.", "Alta/Esencial", "Encargada de Compras"],
      ["RF12", "Generación de órdenes de compra", "Genera las órdenes de compra con formato corporativo y folio consecutivo, listas para imprimir o enviar al proveedor por correo electrónico, en sustitución de la plantilla actual de Word.", "Alta/Esencial", "Encargada de Compras"],
      ["RF13", "Recepción de mercancía contra OC", "Al llegar la mercancía, permite registrar la recepción (total o parcial) vinculada a la orden de compra, capturando la factura del proveedor y actualizando el estatus de la orden y la existencia del almacén.", "Alta/Esencial", "Encargada de Compras"],
      ["RF14", "Sugerencias automáticas de reorden", "Calcula puntos de reorden a partir de mínimos, consumo histórico y tiempo de entrega del proveedor, y sugiere cuándo y cuánto comprar de cada producto para evitar sobrestock y faltantes.", "Media/Deseado", "Encargada de Compras"],
      ["RF15", "Costo de importación (landed cost)", "Para las órdenes de compra de importación, permite capturar gastos asociados (aduana, flete, tipo de cambio) y calcular el costo real por producto, en sustitución del cálculo paralelo en Excel.", "Media/Deseado", "Encargada de Compras"],
      ["RF16", "Reportes y comparativos de compras", "Emite reportes de órdenes de compra abiertas y vencidas, comparativos de precios entre proveedores, antigüedad de cuentas por pagar, productos de mayor consumo (clasificación ABC) y desviación contra presupuesto.", "Alta/Esencial", "Encargada de Compras"],
      ["RF17", "Dashboard ejecutivo con KPIs", "Presenta un tablero directivo con indicadores semanales (ventas por línea, rotación de inventario, productos agotados, órdenes de compra abiertas) y mensuales (margen bruto por familia, top 20 de productos por venta, productos sin movimiento mayor a 90 días, diferencias físico contra sistema).", "Alta/Esencial", "Dirección General"],
      ["RF18", "Exportación a Excel y CSV", "Todos los reportes y vistas tabulares podrán exportarse a Excel (XLSX) y CSV para su procesamiento en CONTPAQi y para que el contador timbre los CFDI 4.0 desde un PAC externo.", "Alta/Esencial", "Dirección General"],
      ["RF19", "Bitácora de auditoría y respaldos", "Registra cada operación (alta, modificación, baja, movimiento) con usuario, fecha, hora y dato afectado, sin posibilidad de borrar registros sin dejar huella. Ejecuta respaldos automáticos diarios con retención de al menos 30 días.", "Alta/Esencial", "Dirección General"],
      ["RF20", "Reportes operativos del almacén", "Genera reportes de existencias por producto y familia, productos sin movimiento en los últimos meses (configurable), productos próximos a agotarse y diferencias entre el inventario físico y la existencia del sistema.", "Alta/Esencial", "Encargado de Almacén"],
    ],
  },

  // [Apéndice C, §3.2 de la ERS]
  equivalenciaRF: [
    ["RF1", "RF19"], ["RF2", "RF20"], ["RF3", "RF01"], ["RF4", "RF02"], ["RF5", "RF03"],
    ["RF6", "RF04"], ["RF7", "RF05"], ["RF8", "RF07"], ["RF9", "RF08"], ["RF10", "RF09"],
    ["RF11", "RF10"], ["RF12", "RF11"], ["RF13", "RF12"], ["RF14", "RF13"], ["RF15", "RF14"],
    ["RF16", "RF15"], ["RF17", "RF16"], ["RF18", "RF17"], ["RF19", "RF18"], ["RF20", "RF06"],
  ],

  rnf: {
    intro: [
      "Se presentan los 9 requerimientos no funcionales del sistema (RNF1 a RNF9) con su descripción.",
    ],
    filas: [
      ["RNF1", "Rendimiento", "Las consultas de existencia desde el mostrador deben resolverse en pocos segundos, sin exceder nunca los diez segundos. Los reportes operativos no deben afectar significativamente el tráfico de la red.", "ERS §3.3.1"],
      ["RNF2", "Confiabilidad e integridad de los datos", "Es el atributo rector del sistema: cuando el sistema diga que un producto está disponible, debe estar físicamente, y viceversa. Las actualizaciones de existencia son transaccionales: si una operación falla a la mitad, todos los cambios se revierten. Los datos mostrados al mostrador, al almacén y a compras deben ser coherentes entre sí.", "ERS §3.3.3"],
      ["RNF3", "Seguridad y control de acceso", "Cada usuario tiene su propia cuenta y contraseña personal, intransferible. El control de acceso es por rol: cada usuario solo ve y opera las funciones de su perfil.", "ERS §3.3.2"],
      ["RNF4", "Respaldo y auditoría de la información", "Todo movimiento (alta, modificación, baja, entrada, salida) queda en una bitácora de auditoría con usuario, fecha, hora y dato afectado, y ningún registro puede borrarse sin dejar huella. Se ejecutan respaldos automáticos diarios con retención de al menos treinta días.", "ERS §3.3.2 y RF19"],
      ["RNF5", "Disponibilidad y tolerancia a fallos de internet", "El sistema debe estar disponible de lunes a sábado en el horario laboral, incluido el medio turno del sábado (de 8:00 a 13:00). Las consultas de existencia y catálogo deben funcionar en modo degradado sin conexión a internet, y al restablecerse el servicio se sincroniza. El mantenimiento se programa solo en domingo.", "ERS §3.3.4 y §2.5"],
      ["RNF6", "Usabilidad", "La interfaz debe ser simple, tipo app, adaptada al perfil de cada usuario (personal con conocimientos básicos de computación y uso de dispositivos móviles), con fotografía del producto en las pantallas de búsqueda y surtido. El personal recibe capacitación práctica en un ambiente de pruebas antes de operar en producción.", "ERS §3.1.1, §2.3, §2.5 y Apéndice A"],
      ["RNF7", "Mantenibilidad", "El sistema se entrega con documentación técnica completa, manuales de usuario y de operación, código fuente y guías de despliegue, para no depender de un único desarrollador. La arquitectura es modular, de modo que se agregan funciones sin afectar las existentes, y hay un ambiente de pruebas separado del productivo.", "ERS §3.3.5"],
      ["RNF8", "Portabilidad y compatibilidad", "Opera como aplicación web en navegadores actualizados, con diseño responsivo para PC, tablet y teléfono, y es compatible con lectores de código de barras estándar (USB y Bluetooth en modo HID) sin software adicional del fabricante.", "ERS §3.3.6"],
      ["RNF9", "Escalabilidad", "El sistema debe soportar al menos ocho usuarios concurrentes en la operación inicial y escalar hasta doce a un año, considerando la expansión hacia Guaymas; a largo plazo podría extenderse a una nueva sucursal con consolidación de inventario y reportes corporativos.", "ERS §3.3.1 y §2.6"],
    ],
  },

  propuesta: {
    parrafos: [
      "Se propone el SIA-NP, un sistema web a la medida que sustituye el libro de remisiones y el Excel. Registra cada movimiento con su responsable y su documento, actualiza la existencia al momento y se organiza en cinco módulos:",
    ],
    modulos: [
      ["Seguridad", "Inicio de sesión con cuenta individual, roles y permisos por módulo, bloqueo de la cuenta tras tres intentos fallidos y bitácora de auditoría.", "CU8"],
      ["Catálogos", "Alta, cambio y baja lógica de productos, ubicaciones, proveedores, clientes y usuarios.", "Apoyan a todos los CU"],
      ["Almacén", "Registro de movimientos con lector de código de barras, notas de salida y órdenes de surtido, existencias y kardex, inventario físico con cálculo de diferencias y devoluciones de cliente.", "CU1, CU2, CU3, CU4"],
      ["Compras", "Órdenes de compra con folio y formato corporativo, recepción total o parcial contra la orden, estados de la orden y sugerencias de reorden.", "CU5, CU6"],
      ["Dirección", "Dashboard de KPIs, consulta del kardex y de la bitácora, y exportación de reportes a Excel y CSV.", "CU7"],
    ],
    tecnologia: [
      ["Presentación", "React + Vite (aplicación de página única)", "Interfaz web responsiva; el navegador del usuario ejecuta la aplicación."],
      ["Lógica de negocio", "Node.js + Express", "API REST con rutas, controladores y entidades que siguen el diagrama de clases; validaciones y reglas del negocio."],
      ["Datos", "Microsoft SQL Server 2022", "Base de datos SIA_NP con 14 tablas normalizadas; los procedimientos almacenados con transacción registran movimientos y recepciones."],
      ["Dispositivos", "Lector de código de barras (modo HID), impresora, PC, tablet y teléfono", "Captura de productos y emisión de documentos impresos."],
    ],
    beneficios: [
      "Reducir la diferencia entre el inventario físico y el del sistema del 5 % actual a menos del 1 %, que es la meta de la Dirección General, y con ello las pérdidas estimadas del 8 al 10 % del margen anual.",
      "Evitar vender mercancía que no existe, porque cada movimiento actualiza la existencia de inmediato y de forma transaccional.",
      "Encontrar los productos rápido, porque cada uno tiene su ubicación (pasillo, anaquel y nivel) y su fotografía.",
      "Contar con trazabilidad: kardex y bitácora indican quién hizo cada operación, cuándo y con qué documento.",
      "Reducir errores de captura y de surtido con el lector de código de barras y las órdenes de surtido legibles.",
      "Llevar las compras dentro del sistema: órdenes con folio y formato corporativo, recepción ligada a la orden y estados de la orden siempre actualizados.",
      "Dar a la Dirección indicadores confiables y exportación a Excel y CSV para su uso en CONTPAQi.",
    ],
    fueraDeAlcance: [
      "Integración directa con CONTPAQi y con un PAC para CFDI 4.0: la ERS la deja para una segunda fase; en la primera solo se exporta a CSV y XLSX.",
      "Costo de importación o landed cost (RF15): no se implementó en el prototipo.",
      "Modo sin conexión (consulta en modo degradado) y respaldos automáticos (parte de RNF4 y RNF5): no se implementaron en el prototipo.",
      "Sucursal de Guaymas y consolidación de inventarios: evolución prevista a largo plazo.",
      "Implantación real en Neumática del Pacífico, hospedaje del sistema y migración de los datos del Excel del cliente: el prototipo se entrega para demostración en clase.",
    ],
  },

  introCasosUso: [
    "El diagrama muestra los ocho casos de uso del sistema y sus actores; después se presenta la tabla del escenario de cada caso de uso.",
  ],
  introEstructuraModular: [
    "El SIA-NP se divide en cinco módulos: Seguridad, Catálogos, Almacén, Compras y Dirección, cada uno con sus submódulos.",
  ],
  introModeloDatos: [
    "El modelo de datos se compone del diccionario de datos (114 campos de 14 tablas) y del diagrama entidad-relación.",
  ],
  introClases: [
    "El diagrama tiene 22 clases de interfaz, de control y de entidad. Se presenta completo y después en cuatro vistas.",
  ],
  introSecuencia: [
    "Se elaboraron los diagramas de secuencia de los dos casos de uso críticos: CU6 (SD1) y CU1 (SD2).",
  ],
  textoMer: "Se presenta una vista general y después un diagrama por catálogo, en notación de Chen.",
  introBD: [
    "La base de datos se implementó en SQL Server con 14 tablas en cuatro catálogos. Las figuras muestran el esquema de cada catálogo en notación pata de gallo, con sus columnas, tipos y llaves.",
  ],
  textoNormalizada: "Todas las tablas están en tercera forma normal: los campos son atómicos, no hay dependencias parciales en las llaves compuestas y los datos que dependían de otro campo no clave se movieron a tablas de catálogo:",

  // Tabla 2 del Proyecto de BD, Parte I: [documento, descripción, dato que aporta]
  anexoDocumentosFuente: [
    ["Libro físico de remisiones", "Libro en el que se anotan las salidas de mercancía.", "Fecha, cliente, productos surtidos, cantidad, número de remisión y firma de recibido."],
    ["Excel \"INV ALMACÉN\" (454 registros)", "Hoja principal de control del inventario.", "Código interno, descripción, familia, existencia, mínimo, máximo, costo y precio."],
    ["Excel \"Hoja3\" (ubicaciones)", "Hoja de control por ubicación física.", "Código de producto, rack o pasillo, anaquel y caja o nivel."],
    ["Excel \"Hoja4\" (precios con IVA)", "Hoja de precios unitarios, IVA y márgenes.", "Código, costo sin IVA, IVA, precio con IVA y margen."],
    ["Factura o remisión del proveedor", "Documento que acompaña la mercancía recibida.", "Proveedor, RFC, número de factura, productos, cantidad recibida, costo unitario y fecha."],
    ["Orden de compra en Word", "Plantilla manual con la que se pide mercancía al proveedor.", "Folio, proveedor, fecha, productos, cantidad solicitada, costo y condiciones."],
    ["Vale interno de salida", "Documento para sacar mercancía para uso interno.", "Producto, cantidad, área que solicita, motivo y fecha."],
    ["Hoja de conteo de inventario físico", "Formato en que se anota lo contado en el almacén.", "Familia, producto, ubicación, cantidad contada, responsable y fecha."],
    ["Nota de devolución de cliente", "Formato físico con que se recibe una devolución.", "Documento de venta original, cliente, producto, cantidad, motivo y estado de la mercancía."],
    ["Lista de proveedores", "Relación de los proveedores de la empresa.", "Razón social, RFC, clasificación, contacto, teléfono, correo y tiempo de entrega."],
  ],

  notaImagenesEntrevistas: "No se tomaron fotografías de las entrevistas. Como evidencia se anexan las capturas del Excel con el que la empresa controla hoy su inventario: hojas \"INV ALMACÉN\", \"Hoja3\" y \"Hoja4\".",

  conclusion: [
    "El trabajo permitió recorrer el proceso completo de la ingeniería de software con un cliente real: se partió de entrevistas con los usuarios de Neumática del Pacífico, se definió el problema (inventarios que no coinciden con la realidad, con una diferencia de alrededor del 5 %), se especificaron 20 requerimientos funcionales y 9 no funcionales, y a partir de ellos se elaboraron los modelos de análisis y de diseño: casos de uso, actividades, secuencia, CRC, clases, estados, base de datos, interfaces, salidas y componentes.",
    "Una enseñanza importante fue la coherencia entre entregables. Los casos de uso, las tarjetas CRC, el diagrama de clases y la base de datos se revisaron entre sí, y las contradicciones que aparecieron (por ejemplo, en los flujos de algunos casos de uso o en la numeración de los requerimientos) se corrigieron en el modelo correspondiente. También se vio que el análisis orientado a objetos se traduce de forma directa en la estructura del sistema: la capa de interfaz, control y entidad del diagrama de clases es la misma organización de carpetas del prototipo.",
    "El SIA-NP queda como una propuesta viable y con un prototipo funcional para los casos de uso CU1 a CU8. Para llevarlo a la empresa faltaría validar con la Dirección General la misión y la visión propuestas, atender lo que quedó fuera del prototipo (modo sin conexión, respaldos, landed cost) y, en una segunda fase, integrar CONTPAQi y el timbrado de CFDI 4.0. Con ello se espera acercar a Neumática del Pacífico a la meta de reducir la diferencia de inventario a menos del 1 %.",
  ],
  // Descripción breve de cada diagrama de actividad en carril (según scripts/actividades/definiciones.py)
  descripcionesActividad: {
    CU1: "El usuario elige el tipo de movimiento, busca el producto y captura cantidad, ubicación y documento; el sistema valida, actualiza la existencia, el kardex y la bitácora, y muestra el folio. Si cancela, falta un dato o la salida excede la existencia, no se registra.",
    CU2: "El usuario busca el producto y el sistema muestra su existencia, su ubicación y su historial de movimientos, que se puede filtrar y exportar.",
    CU3: "El usuario elige un conteo parcial o completo y captura lo contado; el sistema compara contra la existencia, muestra las diferencias y, al cerrar el conteo, genera los ajustes.",
    CU4: "El usuario selecciona al cliente, el documento de salida y los productos devueltos con su motivo y estado; el sistema regresa al inventario la mercancía en buen estado y registra el movimiento.",
    CU5: "La Encargada de Compras elige al proveedor y agrega productos con cantidad y precio; el sistema calcula el total y, al emitir, asigna el folio y genera el documento de la orden.",
    CU6: "El usuario busca la orden de compra y captura lo recibido, la ubicación y la factura; el sistema genera la entrada, actualiza existencia y kardex, y deja la orden Recibida o Parcialmente recibida.",
    CU7: "El usuario abre el dashboard y el sistema calcula y muestra los indicadores del periodo, que se pueden consultar a detalle o exportar.",
    CU8: "El usuario captura usuario y contraseña; el sistema los valida, bloquea la cuenta al tercer intento fallido y, si son correctos, habilita los módulos de su rol.",
  },
  descripcionesSecuencia: {
    "SD1 Recibir mercancía contra orden de compra": "La Encargada de Compras busca la orden de compra y captura lo recibido. ControladorRecepcion compara contra lo pedido, crea la recepción y la entrada, actualiza existencia y kardex, y cambia el estado de la orden.",
    "SD2 Registrar movimientos": "El Encargado de Almacén escanea el producto y captura el movimiento. ControladorMovimientos valida ubicación y existencia, crea el movimiento, actualiza existencia y kardex, lo registra en la bitácora y revisa el punto de reorden.",
  },
};
