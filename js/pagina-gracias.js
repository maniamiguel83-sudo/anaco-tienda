/* Gracias: purchase una sola vez por pedido. */
(function () {
  var A = Analitica, cont = document.getElementById("gracias"), ped = null;
  try { ped = JSON.parse(sessionStorage.getItem("anaco_pedido")); } catch (e) {}
  if (!ped) {
    cont.innerHTML = '<div class="panel caja"><h1>No hay un pedido reciente</h1><p>Elige un servicio y completa el checkout simulado.</p><a class="btn" href="index.html">Ir al catálogo</a></div>';
    return;
  }
  if (!ped.enviado) {
    A.propiedadesUsuario({ tipo_cliente: ped.tipo_cliente });
    var p = { transaction_id: ped.transaction_id, affiliation: "ANACO", value: ped.value, shipping: 0, tipo_cliente: ped.tipo_cliente, items: ped.items };
    if (ped.coupon) p.coupon = ped.coupon;
    A.enviar("purchase", p);
    ped.enviado = true;
    try { sessionStorage.setItem("anaco_pedido", JSON.stringify(ped)); } catch (e) {}
    Carrito.vaciar();
  }
  var h = '<div class="panel caja"><h1>¡Gracias por tu compra simulada!</h1><p>Este pedido es ficticio: no se realizó ningún cobro.</p><dl class="datos">' +
    '<dt>Pedido</dt><dd id="d-id"></dd><dt>Empresa (ficticia)</dt><dd id="d-emp"></dd><dt>País</dt><dd id="d-pais"></dd>' +
    '<dt>Facturación</dt><dd id="d-mod"></dd><dt>Medio de pago</dt><dd id="d-pago"></dd><dt>Tipo de cliente</dt><dd id="d-tipo"></dd></dl>' +
    '<div class="resumen">' + ped.items.map(function (i) { return '<div><span>' + i.item_name + ' ×' + i.quantity + '</span><span>' + formatoCOP(i.price * i.quantity) + '</span></div>'; }).join("") +
    (ped.coupon ? '<div><span>Cupón</span><span>' + ped.coupon + '</span></div>' : '') +
    '<div><span>Envío</span><span>' + formatoCOP(0) + '</span></div><div class="total"><span>Total</span><span>' + formatoCOP(ped.value) + '</span></div></div>' +
    '<a class="btn" href="index.html">Volver al inicio</a></div>';
  cont.innerHTML = h;
  [["d-id", ped.transaction_id], ["d-emp", ped.empresa], ["d-pais", ped.pais], ["d-mod", ped.modalidad], ["d-pago", ped.pago], ["d-tipo", ped.tipo_cliente]]
    .forEach(function (x) { document.getElementById(x[0]).textContent = x[1]; });
})();
