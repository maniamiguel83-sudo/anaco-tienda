/* Catálogo ficticio de ANACO S.A.S. Precios enteros en COP. */
(function () {
  var SAAS = "Suscripción SaaS", PRO = "Servicios profesionales";
  window.PRODUCTOS = [
    { id: "ANA-001", nombre: "ANACO 360 Esencial", categoria: SAAS, precio: 400000, unidad: "por mes",
      descripcion: "Panel de análisis de exportaciones con series históricas por producto y país de destino, más una proyección trimestral para tus principales partidas.",
      incluye: ["Hasta 3 partidas arancelarias", "Series históricas por país de destino", "Proyección trimestral con margen de error", "Informe mensual en PDF", "Soporte por correo en horario laboral"],
      plazo: "Activación en 3 días hábiles. Suscripción mensual renovable.", modalidad: "Remoto" },
    { id: "ANA-002", nombre: "ANACO 360 Profesional", categoria: SAAS, precio: 900000, unidad: "por mes",
      descripcion: "Para exportadores en crecimiento: más partidas, proyección semestral y alertas sobre precios internacionales y tasa de cambio.",
      incluye: ["Hasta 10 partidas arancelarias", "Proyección semestral con escenarios", "Alertas de precios y tasa de cambio", "Hasta 3 usuarios", "Sesión mensual de acompañamiento"],
      plazo: "Activación en 3 días hábiles. Suscripción mensual renovable.", modalidad: "Remoto" },
    { id: "ANA-003", nombre: "ANACO 360 Empresarial", categoria: SAAS, precio: 1800000, unidad: "por mes",
      descripcion: "Plataforma completa para empresas con operación en varios mercados: proyección a 12 meses, usuarios ilimitados y un analista asignado.",
      incluye: ["Partidas y mercados ilimitados", "Proyección a 12 meses por escenarios", "Usuarios ilimitados", "Analista dedicado", "Conexión de datos propia (API ficticia)"],
      plazo: "Activación en 5 días hábiles. Suscripción mensual renovable.", modalidad: "Remoto" },
    { id: "ANA-004", nombre: "Diagnóstico e incorporación de datos", categoria: PRO, precio: 1200000, unidad: "por proyecto",
      descripcion: "Revisamos las fuentes de datos de tu empresa, las limpiamos y las integramos para que queden listas para el análisis predictivo.",
      incluye: ["Auditoría de fuentes de datos", "Limpieza y estandarización", "Integración con la plataforma ANACO 360", "Tablero base de exportaciones", "Informe de hallazgos y recomendaciones"],
      plazo: "3 semanas desde la entrega de los datos.", modalidad: "Remoto" },
    { id: "ANA-005", nombre: "Estudio predictivo especializado de mercados", categoria: PRO, precio: 3000000, unidad: "por estudio",
      descripcion: "Estudio a la medida de un producto y un mercado de destino, con modelo predictivo, escenarios de demanda y recomendaciones de entrada.",
      incluye: ["Modelo predictivo del mercado elegido", "Escenarios de demanda con margen de error", "Análisis de competencia y aranceles", "Informe ejecutivo", "Sesión de presentación de resultados"],
      plazo: "6 semanas desde la definición del alcance.", modalidad: "Remoto" }
  ];
  window.buscarProducto = function (id) {
    for (var i = 0; i < PRODUCTOS.length; i++) if (PRODUCTOS[i].id === id) return PRODUCTOS[i];
    return null;
  };
  window.formatoCOP = function (n) {
    return new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(n);
  };
  /* Icono SVG 3D propio: prismas isométricos y línea de tendencia animada por servicio. */
  function prisma3D(x, h, op) {
    var y = 58 - h, w = 13, dx = 6, dy = -4;
    var frente = x + "," + y + " " + (x + w) + "," + y + " " + (x + w) + ",58 " + x + ",58";
    var techo = x + "," + y + " " + (x + dx) + "," + (y + dy) + " " + (x + w + dx) + "," + (y + dy) + " " + (x + w) + "," + y;
    var lado = (x + w) + "," + y + " " + (x + w + dx) + "," + (y + dy) + " " + (x + w + dx) + "," + (58 + dy) + " " + (x + w) + ",58";
    return '<g class="barra-3d" opacity="' + op + '">' +
      '<polygon points="' + frente + '" fill="#CFA95E"/>' +
      '<polygon points="' + lado + '" fill="#7C5F28"/>' +
      '<polygon points="' + techo + '" fill="#E8C984"/></g>';
  }
  window.iconoProducto = function (i) {
    var a = [[26,20,12],[30,22,10],[32,24,8],[24,28,16],[28,16,6]][i % 5];
    var y2 = (30 - a[2] / 2).toFixed(1), y3 = (14 + a[2] / 3).toFixed(1), y4 = (8 + a[2] / 4).toFixed(1);
    return '<svg viewBox="0 0 120 64" role="img" aria-label="Icono de tendencia 3D">' +
      '<line x1="8" y1="59" x2="112" y2="59" stroke="#38BDF8" stroke-opacity=".28" stroke-width="1"/>' +
      prisma3D(14, a[0], ".78") + prisma3D(42, a[1], ".88") + prisma3D(70, a[2] + 14, "1") +
      '<polyline class="tendencia-3d" points="8,48 35,34 62,' + y2 + ' 92,' + y3 + ' 112,' + y4 + '" fill="none" stroke="#4CE0EB" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<circle class="nodo-3d" cx="35" cy="34" r="3" fill="#38BDF8"/>' +
      '<circle class="nodo-3d" cx="92" cy="' + y3 + '" r="3" fill="#38BDF8"/>' +
      '<circle class="nodo-3d" cx="112" cy="' + y4 + '" r="3.4" fill="#E8C984"/></svg>';
  };
})();
