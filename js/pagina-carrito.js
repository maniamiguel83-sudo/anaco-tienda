/* Carrito: cantidades, cupón, view_cart, add_to_cart y remove_from_cart. */
(function () {
  var A = Analitica, C = Carrito, cont = document.getElementById("carrito"), primera = true;

  function pintar() {
    var l = C.lineas();
    if (!l.length) {
      cont.innerHTML = '<div class="panel caja"><h1>Tu carrito está vacío</h1><p>Elige un servicio del catálogo para empezar.</p><a class="btn" href="index.html#catalogo">Ver servicios</a></div>';
      return;
    }
    var cp = C.cupon(), t = C.totales();
    var filas = l.map(function (x) {
      var p = buscarProducto(x.id), pu = C.precioUnit(p, !!cp);
      return '<tr><td><a href="producto.html?id=' + p.id + '">' + p.nombre + '</a><br><small>' + p.unidad + '</small></td>' +
        '<td>' + (cp ? '<s>' + formatoCOP(p.precio) + '</s> ' : '') + formatoCOP(pu) + '</td>' +
        '<td><div class="cant"><button type="button" data-a="menos" data-id="' + p.id + '" aria-label="Disminuir">−</button><span>' + x.cantidad +
        '</span><button type="button" data-a="mas" data-id="' + p.id + '" aria-label="Aumentar">+</button></div></td>' +
        '<td>' + formatoCOP(pu * x.cantidad) + '</td>' +
        '<td><button type="button" class="enlace" data-a="quitar" data-id="' + p.id + '">Quitar</button></td></tr>';
    }).join("");
    cont.innerHTML =
      '<h1>Tu carrito</h1><div class="panel tabla-wrap"><table class="tabla"><thead><tr><th>Servicio</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th><th></th></tr></thead><tbody>' + filas + '</tbody></table></div>' +
      '<div class="dos"><form id="f-cupon" class="panel caja"><label for="cupon">Cupón de descuento</label>' +
      '<div class="fila"><input id="cupon" type="text" placeholder="Ej.: ANUAL8" autocomplete="off" value="' + (cp || "") + '">' +
      '<button class="btn btn-sec" type="submit">Aplicar</button></div><p id="msg-cupon" class="aviso" role="status">' + (cp ? "Cupón ANUAL8 aplicado: 8 % de descuento." : "") + '</p></form>' +
      '<div class="panel caja resumen"><div><span>Subtotal</span><span>' + formatoCOP(t.subtotal) + '</span></div>' +
      (cp ? '<div><span>Descuento ANUAL8 (8 %)</span><span>−' + formatoCOP(t.descuento) + '</span></div>' : '') +
      '<div><span>Envío</span><span>' + formatoCOP(0) + '</span></div>' +
      '<div class="total"><span>Total</span><span>' + formatoCOP(t.total) + '</span></div>' +
      '<a class="btn" href="checkout.html">Ir al checkout</a></div></div>';
  }

  cont.addEventListener("click", function (ev) {
    var b = ev.target.closest("button[data-a]"); if (!b) return;
    var id = b.dataset.id, a = b.dataset.a;
    var x = C.lineas().filter(function (i) { return i.id === id; })[0]; if (!x) return;
    if (a === "mas") { C.agregar(id, 1); A.enviar("add_to_cart", C.evento([{ id: id, cantidad: 1 }])); }
    else {
      var n = a === "menos" ? 1 : x.cantidad, cp = C.cupon();
      var e = C.evento([{ id: id, cantidad: n }]);
      C.quitar(id, n);
      A.enviar("remove_from_cart", e);
    }
    pintar();
  });
  cont.addEventListener("submit", function (ev) {
    if (ev.target.id !== "f-cupon") return;
    ev.preventDefault();
    var v = document.getElementById("cupon").value;
    if (C.aplicarCupon(v)) pintar();
    else document.getElementById("msg-cupon").textContent = "Ese cupón no es válido. Prueba con ANUAL8.";
  });

  pintar();
  var l = C.lineas();
  if (l.length) A.enviar("view_cart", C.evento(l));
})();
