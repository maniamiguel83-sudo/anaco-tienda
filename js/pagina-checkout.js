/* Checkout en dos pasos: begin_checkout, add_shipping_info, add_payment_info. */
(function () {
  var A = Analitica, C = Carrito, l = C.lineas();
  if (!l.length) { location.replace("carrito.html"); return; }
  var ev = C.evento(l), t = C.totales();

  document.getElementById("resumen").innerHTML =
    l.map(function (x) { var p = buscarProducto(x.id); return '<div><span>' + p.nombre + ' ×' + x.cantidad + '</span><span>' + formatoCOP(C.precioUnit(p, !!t.cupon) * x.cantidad) + '</span></div>'; }).join("") +
    (t.cupon ? '<div><span>Cupón ANUAL8</span><span>−' + formatoCOP(t.descuento) + '</span></div>' : '') +
    '<div><span>Envío</span><span>' + formatoCOP(0) + '</span></div>' +
    '<div class="total"><span>Total</span><span>' + formatoCOP(t.total) + '</span></div>';

  A.enviar("begin_checkout", ev);

  var f1 = document.getElementById("f-fact"), f2 = document.getElementById("f-pago"), tipo = "", modalidad = "", empresa = "", pais = "";
  f1.addEventListener("submit", function (e) {
    e.preventDefault();
    empresa = document.getElementById("empresa").value.trim();
    pais = document.getElementById("pais").value;
    modalidad = f1.elements["modalidad"].value;
    tipo = pais === "Colombia" ? "Nacional" : "Internacional";
    A.propiedadesUsuario({ tipo_cliente: tipo });
    A.enviar("add_shipping_info", Object.assign({ shipping_tier: tipo + " - " + modalidad }, ev));
    document.getElementById("paso1").hidden = true;
    document.getElementById("paso2").hidden = false;
    document.getElementById("indicador").textContent = "Paso 2 de 2: Pago simulado";
    document.getElementById("paso2").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  f2.addEventListener("submit", function (e) {
    e.preventDefault();
    var pago = f2.elements["pago"].value;
    var pedido = {
      transaction_id: "ANA-" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase(),
      value: ev.value, coupon: ev.coupon || null, tipo_cliente: tipo, empresa: empresa, pais: pais,
      modalidad: modalidad, pago: pago, items: ev.items, enviado: false
    };
    try { sessionStorage.setItem("anaco_pedido", JSON.stringify(pedido)); } catch (x) {}
    A.enviarYNavegar("add_payment_info", Object.assign({ payment_type: pago }, ev), "gracias.html");
  });
})();
