/* Inicio: catálogo, banner del cupón y eventos de lista y promoción. */
(function () {
  var A = Analitica, P = PRODUCTOS;
  var LISTA = { item_list_id: "catalogo_principal", item_list_name: "Catálogo principal de servicios ANACO" };
  var todas = P.map(function (p) { return { id: p.id, cantidad: 1 }; });

  document.getElementById("catalogo").innerHTML = P.map(function (p, i) {
    return '<a class="tarjeta panel" href="producto.html?id=' + p.id + '" data-id="' + p.id + '" data-i="' + i + '">' +
      '<div class="icono">' + iconoProducto(i) + '</div>' +
      '<span class="cat">' + p.categoria + '</span><h3>' + p.nombre + '</h3><p>' + p.descripcion + '</p>' +
      '<div class="precio"><strong>' + formatoCOP(p.precio) + '</strong> <small>' + p.unidad + '</small></div>' +
      '<span class="ver">Ver detalle</span></a>';
  }).join("");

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
    inclinar(document.querySelector(".grafico"), 8, "2deg", "-4deg");
    document.querySelectorAll("#catalogo .tarjeta").forEach(function (t) {
      inclinar(t, 7, "0deg", "0deg");
    });
  }
})();
