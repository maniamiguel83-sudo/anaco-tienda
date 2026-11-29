/* GA4 + Monitor de eventos didáctico. Expone window.Analitica. */
(function () {
  var CFG = window.TIENDA_CONFIG || {};
  var ID = String(CFG.GA_MEASUREMENT_ID || "").trim();
  var ACTIVO = /^G-[A-Z0-9]{4,}$/i.test(ID) && ID !== "G-XXXXXXXXXX";
  var DEBUG = CFG.DEBUG_MODE === true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  if (ACTIVO) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ID);
    document.head.appendChild(s);
    gtag("js", new Date());
    if (DEBUG) gtag("config", ID, { debug_mode: true }); else gtag("config", ID);
  }

  /* ---------- Monitor: registro de eventos ---------- */
  var KE = "anaco_eventos", KO = "anaco_origen", KM = "anaco_monitor_oculto";
  function leerEv() { try { return JSON.parse(sessionStorage.getItem(KE)) || []; } catch (e) { return []; } }
  function fmt(n) { return "$ " + Number(n).toLocaleString("es-CO"); }
  function resumen(n, p) {
    if (n === "page_view") return (location.pathname.split("/").pop() || "index.html") + location.search;
    var a = [];
    if (p.promotion_id) a.push("promo " + p.promotion_id);
    if (p.transaction_id) a.push(p.transaction_id);
    if (p.items && p.items.length) a.push(p.items.length > 2 ? p.items.length + " servicios" :
      p.items.map(function (i) { return i.item_name + (i.quantity > 1 ? " ×" + i.quantity : ""); }).join(", "));
    if (p.value != null) a.push(fmt(p.value));
    if (p.coupon) a.push("cupón " + p.coupon);
    if (p.shipping_tier) a.push(p.shipping_tier);
    if (p.payment_type) a.push(p.payment_type);
    if (p.tipo_cliente) a.push(p.tipo_cliente);
    return a.join(" · ");
  }
  function registrar(n, p) {
    var l = leerEv();
    l.push({ t: new Date().toLocaleTimeString("es-CO", { hour12: false }), n: n, r: resumen(n, p || {}) });
    try { sessionStorage.setItem(KE, JSON.stringify(l.slice(-12))); } catch (e) {}
    pintar();
  }
  function pintar() {
    var ol = document.getElementById("mon-lista"); if (!ol) return;
    ol.innerHTML = "";
    leerEv().slice().reverse().forEach(function (e) {
      var li = document.createElement("li");
      var h = document.createElement("span"); h.className = "mon-hora"; h.textContent = e.t;
      var n = document.createElement("strong"); n.textContent = e.n;
      var r = document.createElement("div"); r.className = "mon-res"; r.textContent = e.r;
      li.appendChild(h); li.appendChild(n); li.appendChild(r); ol.appendChild(li);
    });
  }

  /* ---------- API de envío ---------- */
  function enviar(nombre, params) {
    var p = Object.assign({ currency: "COP" }, params || {});
    registrar(nombre, p);
    if (ACTIVO) gtag("event", nombre, p);
  }
  function enviarYNavegar(nombre, params, url) {
    var p = Object.assign({ currency: "COP" }, params || {}), ido = false;
    function ir() { if (ido) return; ido = true; window.location.href = url; }
    registrar(nombre, p);
    if (!ACTIVO) { ir(); return; }
    p.event_callback = ir;
    p.event_timeout = 1000;
    gtag("event", nombre, p);
    setTimeout(ir, 1200);
  }
  function propiedadesUsuario(props) { gtag("set", "user_properties", props); }
  window.Analitica = { enviar: enviar, enviarYNavegar: enviarYNavegar, propiedadesUsuario: propiedadesUsuario, activo: ACTIVO };

  /* ---------- Simular nuevo visitante ---------- */
  function borrarCookiesGA() {
    var host = location.hostname, partes = host.split("."), doms = [host, "." + host];
    for (var i = 1; i < partes.length - 1; i++) { var d = partes.slice(i).join("."); doms.push(d, "." + d); }
    var vence = "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
    document.cookie.split(";").forEach(function (c) {
      var n = c.split("=")[0].trim();
      if (n.indexOf("_ga") !== 0) return;
      document.cookie = n + vence;
      doms.forEach(function (d) { document.cookie = n + vence + ";domain=" + d; });
    });
  }
  function simularVisitante() {
    borrarCookiesGA();
    try { localStorage.removeItem("anaco_carrito"); localStorage.removeItem("anaco_cupon"); sessionStorage.clear(); } catch (e) {}
    window.location.href = "index.html";
  }

  /* ---------- Construcción del panel ---------- */
  var origen = sessionStorage.getItem(KO);
  if (!origen) {
    var q = new URLSearchParams(location.search), src = q.get("utm_source");
    origen = src ? src + " / " + (q.get("utm_medium") || "(sin medium)") + " · " + (q.get("utm_campaign") || "(sin campaña)") : "directo (sin UTM)";
    try { sessionStorage.setItem(KO, origen); } catch (e) {}
  }
  var aside = document.createElement("aside");
  aside.id = "monitor";
  aside.setAttribute("aria-label", "Monitor de eventos");
  aside.innerHTML =
    '<div class="mon-cab"><strong>Monitor de eventos GA4</strong><button type="button" id="mon-ocultar" class="mon-btn">Ocultar</button></div>' +
    '<div id="mon-estado" class="mon-estado"></div>' +
    '<div class="mon-sec"><b>Origen de la visita</b><div id="mon-origen"></div></div>' +
    '<div class="mon-sec mon-eventos"><b>Últimos 12 eventos</b><ol id="mon-lista"></ol></div>' +
    '<button type="button" id="mon-reset" class="mon-btn mon-reset">Simular nuevo visitante</button>';
  var mostrar = document.createElement("button");
  mostrar.type = "button"; mostrar.id = "mon-mostrar"; mostrar.className = "mon-btn"; mostrar.textContent = "Mostrar monitor"; mostrar.hidden = true;
  document.body.appendChild(aside); document.body.appendChild(mostrar);

  var est = document.getElementById("mon-estado");
  if (ACTIVO) { est.className = "mon-estado ok"; est.textContent = "Conectado a " + ID + (DEBUG ? " · modo depuración" : ""); }
  else { est.className = "mon-estado mal"; est.textContent = "Sin ID de medición: los eventos solo se muestran aquí. Edita js/config.js."; }
  document.getElementById("mon-origen").textContent = origen;

  function aplicarEstado(oculto) {
    document.body.classList.toggle("mon-oculto", oculto);
    aside.setAttribute("aria-hidden", oculto ? "true" : "false");
    mostrar.hidden = !oculto;
    try { localStorage.setItem(KM, oculto ? "1" : "0"); } catch (e) {}
  }
  document.getElementById("mon-ocultar").addEventListener("click", function () { aplicarEstado(true); });
  mostrar.addEventListener("click", function () { aplicarEstado(false); });
  document.getElementById("mon-reset").addEventListener("click", simularVisitante);
  aplicarEstado(localStorage.getItem(KM) === "1");

  pintar();
  registrar("page_view", { page_title: document.title });
})();
