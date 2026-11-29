/* Carrito en localStorage y construcción de ítems para GA4. */
(function () {
  var K = "anaco_carrito", KC = "anaco_cupon", CUPON = "ANUAL8", DESC = 0.08;
  function leer() { try { return JSON.parse(localStorage.getItem(K)) || []; } catch (e) { return []; } }
  function guardar(l) { try { localStorage.setItem(K, JSON.stringify(l)); } catch (e) {} }
  var C = window.Carrito = {
    CUPON: CUPON,
    lineas: leer,
    cantidad: function () { return leer().reduce(function (a, l) { return a + l.cantidad; }, 0); },
    agregar: function (id, n) {
      var l = leer(), x = l.filter(function (i) { return i.id === id; })[0];
      if (x) x.cantidad += n; else l.push({ id: id, cantidad: n });
      guardar(l); C.actualizarInsignia();
    },
    quitar: function (id, n) {
      var l = leer(), x = l.filter(function (i) { return i.id === id; })[0];
      if (!x) return 0;
      var q = Math.min(n, x.cantidad);
      x.cantidad -= q;
      guardar(l.filter(function (i) { return i.cantidad > 0; })); C.actualizarInsignia();
      return q;
    },
    vaciar: function () { try { localStorage.removeItem(K); localStorage.removeItem(KC); } catch (e) {} C.actualizarInsignia(); },
    cupon: function () { return localStorage.getItem(KC) === CUPON ? CUPON : null; },
    aplicarCupon: function (c) {
      if (String(c).trim().toUpperCase() !== CUPON) return false;
      localStorage.setItem(KC, CUPON); return true;
    },
    quitarCupon: function () { localStorage.removeItem(KC); },
    precioUnit: function (p, conCupon) { return conCupon ? Math.round(p.precio * (1 - DESC)) : p.precio; },
    /* lineas: [{id, cantidad}] -> ítems GA4 con index; con cupón: price con descuento, discount y coupon. */
    itemsGA: function (lineas, conCupon) {
      return lineas.map(function (l, i) {
        var p = buscarProducto(l.id), pu = C.precioUnit(p, conCupon);
        var it = { item_id: p.id, item_name: p.nombre, item_brand: "ANACO", item_category: p.categoria, price: pu, quantity: l.cantidad, index: i };
        if (conCupon) { it.discount = p.precio - pu; it.coupon = CUPON; }
        return it;
      });
    },
    valor: function (items) { return items.reduce(function (a, i) { return a + i.price * i.quantity; }, 0); },
    /* Parámetros estándar de un evento de comercio: value, items y coupon (si hay). */
    evento: function (lineas) {
      var cp = C.cupon(), items = C.itemsGA(lineas, !!cp), e = { value: C.valor(items), items: items };
      if (cp) e.coupon = cp;
      return e;
    },
    totales: function () {
      var l = leer(), sub = 0, cp = C.cupon(), tot = 0;
      l.forEach(function (x) { var p = buscarProducto(x.id); sub += p.precio * x.cantidad; tot += C.precioUnit(p, !!cp) * x.cantidad; });
      return { subtotal: sub, descuento: sub - tot, total: tot, cupon: cp };
    },
    actualizarInsignia: function () {
      var e = document.getElementById("cnt-carrito"); if (e) e.textContent = C.cantidad();
    }
  };
  C.actualizarInsignia();
})();
