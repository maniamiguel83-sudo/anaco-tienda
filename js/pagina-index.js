/* Inicio: catálogo jerarquizado, banner del cupón, demo interactiva y eventos GA4. */
(function () {
  var A = Analitica, P = PRODUCTOS;
  var LISTA = { item_list_id: "catalogo_principal", item_list_name: "Catálogo principal de servicios ANACO" };
  var todas = P.map(function (p) { return { id: p.id, cantidad: 1 }; });

  function renderTarjeta(p, i) {
    var esSaaS = p.categoria === "Suscripción SaaS";
    var esPopular = p.id === "ANA-002";
    var clases = "tarjeta panel" + (esPopular ? " tarjeta-popular" : "") + (esSaaS ? "" : " tarjeta-proyecto");
    var insignia = esPopular
      ? '<span class="insignia-popular">Más popular</span>'
      : '<span class="insignia-tipo">' + (esSaaS ? "Mensual" : "Proyecto") + "</span>";
    return '<a class="' + clases + '" href="producto.html?id=' + p.id + '" data-id="' + p.id + '" data-i="' + i + '">' +
      '<div class="tarjeta-top"><span class="cat">' + p.categoria + "</span>" + insignia + "</div>" +
      '<div class="icono">' + iconoProducto(i) + "</div>" +
      "<h3>" + p.nombre + "</h3><p>" + p.descripcion + "</p>" +
      '<div class="precio"><strong>' + formatoCOP(p.precio) + "</strong> <small>" + p.unidad + "</small>" +
      '<span class="precio-cupon">8 % dcto. con cupón ANUAL8</span></div>' +
      '<span class="ver">Ver detalle</span></a>';
  }

  var suscripciones = [];
  var proyectos = [];
  P.forEach(function (p, i) {
    if (p.categoria === "Suscripción SaaS") suscripciones.push(renderTarjeta(p, i));
    else proyectos.push(renderTarjeta(p, i));
  });

  document.getElementById("catalogo").innerHTML =
    '<div class="catalogo-grupo">' +
      '<div class="grupo-cab"><h3>Suscripciones mensuales</h3><span>Plataforma ANACO 360 · renovación mensual 100 % remota</span></div>' +
      '<div class="rejilla">' + suscripciones.join("") + "</div>" +
    "</div>" +
    '<div class="catalogo-grupo">' +
      '<div class="grupo-cab"><h3>Servicios por proyecto</h3><span>Consultoría puntual con alcance definido y entregables</span></div>' +
      '<div class="rejilla rejilla-proyectos">' + proyectos.join("") + "</div>" +
    "</div>";

  A.enviar("view_item_list", Object.assign({}, LISTA, { items: Carrito.itemsGA(todas, false) }));

  document.getElementById("catalogo").addEventListener("click", function (ev) {
    var a = ev.target.closest("a.tarjeta"); if (!a) return;
    ev.preventDefault();
    var it = Carrito.itemsGA([{ id: a.dataset.id, cantidad: 1 }], false);
    it[0].index = Number(a.dataset.i);
    A.enviarYNavegar("select_item", Object.assign({}, LISTA, { items: it }), a.getAttribute("href"));
  });

  var promo = {
    promotion_id: "ANUAL8",
    promotion_name: "Cupón ANUAL8: 8 % de descuento",
    creative_name: "banner_cupon_anual8",
    creative_slot: "inicio_banner_superior",
    items: Carrito.itemsGA(todas, true)
  };
  A.enviar("view_promotion", promo);
  document.getElementById("banner-cupon").addEventListener("click", function (ev) {
    ev.preventDefault();
    Carrito.aplicarCupon("ANUAL8");
    A.enviarYNavegar("select_promotion", promo, "carrito.html");
  });

  /* Demo interactiva en el Hero: Demanda / Precios / Países */
  var DEMOS = {
    demanda: {
      titulo: "Demanda exportadora proyectada (índice base 100)",
      lblVal: "Proyección 2027",
      val: "+14,8 %",
      err: "±3,8 %",
      foco: "Volumen (t)",
      etqHist: "Histórico",
      etqProy: "Proyección",
      etqErr: "Margen de error (±)",
      ejes: ["2024", "2026", "2027"],
      banda: "M270 150 C330 120 410 85 530 30 L530 118 C410 132 330 150 270 150 Z",
      hist: "M40 250 C80 238 110 222 150 208 S230 178 270 150",
      proy: "M270 150 C330 136 410 108 530 74",
      barras: "M410 90V126M405 90H415M405 126H415M530 30V118M525 30H535M525 118H535",
      nodos: [[40,250],[110,222],[190,190],[270,150],[410,108],[530,74]],
      caption: "Demo interactiva (Demanda) con datos ficticios e ilustrativos. La banda sombreada muestra el margen de error (±)."
    },
    precios: {
      titulo: "Precio FOB internacional proyectado (USD/kg, índice)",
      lblVal: "Variación est.",
      val: "+7,4 %",
      err: "±4,2 %",
      foco: "USD FOB",
      etqHist: "Serie FOB",
      etqProy: "Escenario",
      etqErr: "Banda de volatilidad (±)",
      ejes: ["2024", "2026", "2027"],
      banda: "M270 172 C335 142 415 114 530 70 L530 164 C415 170 335 176 270 172 Z",
      hist: "M40 218 C85 232 120 198 165 204 S230 184 270 172",
      proy: "M270 172 C335 158 415 140 530 116",
      barras: "M410 116V168M405 116H415M405 168H415M530 70V164M525 70H535M525 164H535",
      nodos: [[40,218],[110,210],[190,196],[270,172],[410,142],[530,116]],
      caption: "Demo interactiva (Precios FOB) con datos ficticios e ilustrativos. Incluye margen de error por volatilidad externa."
    },
    paises: {
      titulo: "Atractivo de mercados destino (EE. UU. · UE · Alianza del Pacífico)",
      lblVal: "Potencial destino",
      val: "EE. UU. +18 %",
      err: "±3,5 %",
      foco: "120 países",
      etqHist: "Base actual",
      etqProy: "Expansión",
      etqErr: "Rango por arancel (±)",
      ejes: ["Alianza Pac.", "Unión Eur.", "EE. UU."],
      banda: "M270 162 C335 128 415 74 530 34 L530 106 C415 122 335 154 270 162 Z",
      hist: "M40 242 C90 232 130 212 175 194 S232 174 270 162",
      proy: "M270 162 C335 140 415 98 530 70",
      barras: "M410 76V120M405 76H415M405 120H415M530 34V106M525 34H535M525 106H535",
      nodos: [[40,242],[110,224],[190,188],[270,162],[410,98],[530,70]],
      caption: "Demo interactiva (Países destino) con datos ficticios e ilustrativos. Refleja margen de error por aranceles y demanda."
    }
  };

  var tabs = document.querySelectorAll(".demo-tab");
  var demoFig = document.getElementById("demo-proyeccion");
  function aplicarDemo(clave) {
    var d = DEMOS[clave]; if (!d) return;
    tabs.forEach(function (t) {
      var act = t.dataset.demo === clave;
      t.classList.toggle("activo", act);
      t.setAttribute("aria-selected", act ? "true" : "false");
    });
    document.getElementById("demo-lbl-val").textContent = d.lblVal;
    document.getElementById("demo-val").textContent = d.val;
    document.getElementById("demo-err").textContent = d.err;
    document.getElementById("demo-foco").textContent = d.foco;
    document.getElementById("demo-titulo").textContent = d.titulo;
    document.getElementById("demo-etq-hist").textContent = d.etqHist;
    document.getElementById("demo-etq-proy").textContent = d.etqProy;
    document.getElementById("demo-etq-err").textContent = d.etqErr;
    document.getElementById("demo-eje-1").textContent = d.ejes[0];
    document.getElementById("demo-eje-2").textContent = d.ejes[1];
    document.getElementById("demo-eje-3").textContent = d.ejes[2];
    document.getElementById("demo-banda").setAttribute("d", d.banda);
    var hist = document.getElementById("demo-hist");
    hist.setAttribute("d", d.hist);
    hist.classList.remove("animar");
    void hist.offsetWidth;
    hist.classList.add("animar");
    document.getElementById("demo-proy").setAttribute("d", d.proy);
    document.getElementById("demo-barras-err").querySelector("path").setAttribute("d", d.barras);
    var nodos = document.getElementById("demo-nodos").querySelectorAll("circle");
    d.nodos.forEach(function (pt, idx) {
      if (!nodos[idx]) return;
      nodos[idx].setAttribute("cx", pt[0]);
      nodos[idx].setAttribute("cy", pt[1]);
    });
    document.getElementById("demo-caption").textContent = d.caption;
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      aplicarDemo(tab.dataset.demo);
    });
  });

  var btnDemo = document.getElementById("btn-ver-demo");
  if (btnDemo && demoFig) {
    btnDemo.addEventListener("click", function (ev) {
      ev.preventDefault();
      demoFig.scrollIntoView({ behavior: "smooth", block: "center" });
      demoFig.classList.add("demo-enfocada");
      setTimeout(function () { demoFig.classList.remove("demo-enfocada"); }, 1400);
      var siguiente = document.querySelector(".demo-tab.activo");
      if (siguiente) siguiente.focus({ preventScroll: true });
    });
  }

  /* Inclinación 3D sutil por puntero (respeta preferencia de movimiento reducido). */
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var inclinar = function (el, max, baseX, baseY) {
      if (!el) return;
      el.addEventListener("pointermove", function (ev) {
        var r = el.getBoundingClientRect();
        var px = (ev.clientX - r.left) / r.width - 0.5;
        var py = (ev.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--rx", (-py * max).toFixed(2) + "deg");
        el.style.setProperty("--ry", (px * max).toFixed(2) + "deg");
      });
      el.addEventListener("pointerleave", function () {
        el.style.setProperty("--rx", baseX);
        el.style.setProperty("--ry", baseY);
      });
    };
    inclinar(demoFig, 7, "2deg", "-4deg");
    document.querySelectorAll("#catalogo .tarjeta").forEach(function (t) {
      inclinar(t, 7, "0deg", "0deg");
    });
  }
})();
