/* Detalle de servicio: view_item y add_to_cart. */
(function () {
  var A = Analitica, id = new URLSearchParams(location.search).get("id"), p = buscarProducto(id);
  var cont = document.getElementById("detalle");
  if (!p) {
    cont.innerHTML = '<div class="panel caja"><h1>Servicio no encontrado</h1><p>Revisa el enlace o vuelve al catálogo.</p><a class="btn" href="index.html">Ir al catálogo</a></div>';
    return;
  }
  document.title = p.nombre + " | ANACO";
  var idx = PRODUCTOS.indexOf(p);
  cont.innerHTML =
    '<div class="detalle panel"><div class="icono grande">' + iconoProducto(idx) + '</div><div>' +
    '<span class="cat">' + p.categoria + '</span><h1>' + p.nombre + '</h1><p>' + p.descripcion + '</p>' +
    '<div class="precio grande"><strong>' + formatoCOP(p.precio) + '</strong> <small>' + p.unidad + '</small></div>' +
    '<h2>Qué incluye</h2><ul class="check">' + p.incluye.map(function (x) { return "<li>" + x + "</li>"; }).join("") + '</ul>' +
    '<p><b>Plazo:</b> ' + p.plazo + '</p><p><b>Modalidad:</b> ' + p.modalidad + '</p>' +
    '<button type="button" id="agregar" class="btn">Agregar al carrito</button> ' +
    '<a class="btn btn-sec" href="index.html#catalogo">Volver al catálogo</a>' +
    '<p id="aviso" class="aviso" role="status"></p></div></div>';

  A.enviar("view_item", { value: p.precio, items: Carrito.itemsGA([{ id: p.id, cantidad: 1 }], false) });

  document.getElementById("agregar").addEventListener("click", function () {
    Carrito.agregar(p.id, 1);
    A.enviar("add_to_cart", Carrito.evento([{ id: p.id, cantidad: 1 }]));
    document.getElementById("aviso").innerHTML = "Servicio agregado (" + Carrito.cantidad() + " en el carrito). <a href=\"carrito.html\">Ir al carrito</a>";
  });
})();
