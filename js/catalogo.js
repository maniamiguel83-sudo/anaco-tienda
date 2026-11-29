(function(){
/* ============================================================
   CATÁLOGO ANACO — Estética Ciber-Industrial de Lujo
   ============================================================ */

var L={item_list_id:"catalogo_principal",item_list_name:"Catálogo principal ANACO"};
var items=PRODUCTOS.map(function(p,i){return CART.item(p,1,i,false)});

/* ---- Helpers de mini-charts SVG ---- */
function miniChart(color,pts){
 var w=260,h=60;
 var paso=w/(pts.length-1);
 var d=pts.map(function(y,i){return(i===0?"M":"L")+(i*paso)+","+(h-y)}).join(" ");
 var dFill=d+" L"+w+","+h+" L0,"+h+" Z";
 var uid="g"+color.replace(/[^a-z0-9]/gi,"");
 return'<svg viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none">'+
  '<defs><linearGradient id="'+uid+'" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="'+color+'" stop-opacity="0.4"/>'+
   '<stop offset="100%" stop-color="'+color+'" stop-opacity="0"/>'+
  '</linearGradient></defs>'+
  '<path d="'+dFill+'" fill="url(#'+uid+')"/>'+
  '<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>'+
 '</svg>';
}

/* Chart grande para hero */
function heroChart(){
 var w=320,h=120;
 var main=[[0,100],[40,88],[80,72],[120,78],[160,60],[200,44],[240,38],[280,22],[320,16]];
 var cono1=[[160,60],[200,46],[240,40],[280,20],[320,8]];
 var cono2=[[160,60],[200,56],[240,54],[280,40],[320,32]];
 function ph(arr){return arr.map(function(p,i){return(i===0?"M":"L")+p[0]+","+p[1]}).join(" ")}
 var area=ph(main)+" L320,"+h+" L0,"+h+" Z";
 var cone=ph(cono1)+" L320,32 "+ph(cono2.slice().reverse()).replace("M","L")+" Z";
 return'<svg viewBox="0 0 '+w+' '+h+'" style="width:100%;height:120px" preserveAspectRatio="none">'+
  '<defs>'+
   '<linearGradient id="hga" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38BDF8" stop-opacity="0.3"/><stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/></linearGradient>'+
   '<linearGradient id="hgb" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#C8A45D" stop-opacity="0"/><stop offset="50%" stop-color="#C8A45D" stop-opacity="0.3"/><stop offset="100%" stop-color="#C8A45D" stop-opacity="0.1"/></linearGradient>'+
  '</defs>'+
  '<path d="'+area+'" fill="url(#hga)"/>'+
  '<path d="'+cone+'" fill="url(#hgb)"/>'+
  '<line x1="160" y1="0" x2="160" y2="'+h+'" stroke="rgba(200,164,93,0.3)" stroke-width="1" stroke-dasharray="4 3"/>'+
  '<path d="'+ph(main)+'" fill="none" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'+
  '<circle cx="160" cy="60" r="4" fill="#38BDF8" opacity="0.9"/>'+
  '<circle cx="160" cy="60" r="9" fill="none" stroke="#38BDF8" stroke-width="1" opacity="0.4"/>'+
  [[0,100],[80,72],[160,60]].map(function(p){return'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3" fill="#C8A45D" opacity="0.8"/>'}).join("")+
 '</svg>';
}

/* ---- Charts por producto ---- */
var MC={
 "ANA-001":miniChart("#38BDF8",[8,20,15,30,22,35,28,40,25,45,30,50,28]),
 "ANA-002":miniChart("#38BDF8",[5,15,10,22,18,32,28,42,35,50,40,55,45]),
 "ANA-003":miniChart("#22D3EE",[3,10,8,18,15,28,25,42,38,55,50,58,52]),
 "ANA-004":miniChart("#C8A45D",[10,18,14,22,20,25,22,28,24,30,26,32,28]),
 "ANA-005":miniChart("#C8A45D",[6,12,10,18,16,26,22,35,30,42,36,48,42])
};
var BG={
 "ANA-001":"rgba(56,189,248,0.08)","ANA-002":"rgba(56,189,248,0.13)",
 "ANA-003":"rgba(34,211,238,0.1)","ANA-004":"rgba(200,164,93,0.08)",
 "ANA-005":"rgba(200,164,93,0.13)"
};
var AC={
 "ANA-001":"#38BDF8","ANA-002":"#38BDF8","ANA-003":"#22D3EE",
 "ANA-004":"#C8A45D","ANA-005":"#E2C275"
};

function tarjeta(p,idx){
 var esPopular=p.id==="ANA-002";
 return'<a class="card'+(esPopular?" popular":"")+'" href="producto.html?id='+p.id+'" data-i="'+idx+'">'+
  (esPopular?'<div class="popular-badge">M\u00e1s popular</div>':'')+
  '<div class="bloque" style="background:'+BG[p.id]+';border-bottom:1px solid rgba(200,164,93,0.12);position:relative">'+
   '<div class="bloque-mini-chart">'+MC[p.id]+'</div>'+
   '<div class="bloque-sigla" style="color:'+AC[p.id]+'">'+p.sigla+'</div>'+
  '</div>'+
  '<div class="cu">'+
   '<div class="cat">'+p.categoria+'</div>'+
   '<h3>'+p.nombre+'</h3>'+
   '<p>'+p.descripcion+'</p>'+
   '<div class="precio">'+UI.fmt(p.precio)+' <small>'+p.unidad+'</small></div>'+
  '</div>'+
 '</a>';
}

var saas=PRODUCTOS.filter(function(p){return p.id==="ANA-001"||p.id==="ANA-002"||p.id==="ANA-003"});
var servicios=PRODUCTOS.filter(function(p){return p.id==="ANA-004"||p.id==="ANA-005"});

/* ============================================================
   BLOQUES HTML
   ============================================================ */

/* == HERO == */
var heroHTML=
'<section style="display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center;padding:80px 48px 60px;max-width:1160px;margin:0 auto">'+
 '<div class="hero-izq">'+
  '<span class="hero-etiqueta">Inteligencia comercial predictiva &middot; Anal\u00edtica exterior</span>'+
  '<h1 style="font-size:clamp(28px,3.5vw,48px);font-weight:800;line-height:1.1;letter-spacing:-.02em;color:#F0EDE6;margin:0">'+
   'Datos reales que anticipan <em style="font-style:normal;background:linear-gradient(135deg,#C8A45D,#E2C275,#C8A45D);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">mercados</em>, '+
   '<em style="font-style:normal;background:linear-gradient(135deg,#C8A45D,#E2C275,#C8A45D);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">predicciones</em> '+
   'que impulsan <em style="font-style:normal;background:linear-gradient(135deg,#C8A45D,#E2C275,#C8A45D);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">exportaciones</em>'+
  '</h1>'+
  '<p class="hero-sub">Proyecci\u00f3n de demanda internacional, precios FOB por partida arancelaria y escenarios por pa\u00eds destino &mdash; plataforma de anal\u00edtica predictiva para exportadores colombianos.</p>'+
  '<div class="hero-acciones">'+
   '<a class="btn-oro" href="#servicios">Explorar planes y servicios</a>'+
   '<a class="btn-ghost" href="#como-funciona">Ver demo &#9654;</a>'+
  '</div>'+
 '</div>'+
 '<div class="hero-panel">'+
  '<div class="panel-label">&#11036; Proyecci\u00f3n de Demanda</div>'+
  '<div class="panel-tabs">'+
   '<div class="panel-tab activo">Demanda</div>'+
   '<div class="panel-tab">Precios</div>'+
   '<div class="panel-tab">Pa\u00edses</div>'+
  '</div>'+
  '<div class="panel-metricas">'+
   '<div class="metrica"><span class="metrica-val">+14,2&nbsp;%</span><span class="metrica-lbl">Pronosticado</span></div>'+
   '<div class="metrica"><span class="metrica-val" style="font-size:17px">USD&nbsp;4,86/kg</span><span class="metrica-lbl">Precio estimado</span></div>'+
   '<div class="metrica"><span class="metrica-val">96,2&nbsp;%</span><span class="metrica-lbl">Confianza del modelo</span></div>'+
  '</div>'+
  '<div class="chart-wrap">'+heroChart()+'</div>'+
 '</div>'+
'</section>';

/* == FRANJA == */
var franjaHTML=
'<div style="max-width:1160px;margin:0 auto 60px;padding:0 48px">'+
 '<div class="hero-franja-inner">'+
  '<div class="franja-fuentes">'+
   '<strong>Datos respaldados por fuentes oficiales:</strong>'+
   'DIAN &middot; DANE &middot; TRADEMAP / UN COMTRADE'+
  '</div>'+
  '<div class="franja-sep"></div>'+
  '<div class="franja-cards">'+
   '<div class="franja-card"><span class="franja-card-val">+5.000</span><span class="franja-card-lbl">Partidas</span></div>'+
   '<div class="franja-card"><span class="franja-card-val">120</span><span class="franja-card-lbl">Pa\u00edses</span></div>'+
   '<div class="franja-card"><span class="franja-card-val" style="font-size:16px">MAPE&nbsp;&plusmn;3,8&nbsp;%</span><span class="franja-card-lbl">Precisi\u00f3n</span></div>'+
  '</div>'+
 '</div>'+
'</div>';

/* == CATÁLOGO + SECCIONES == */
var catalogoHTML=
'<div id="servicios" style="max-width:1100px;margin:0 auto;padding:0 32px 60px">'+

 /* Cupón integrado */
 '<div class="banner-cupon" id="promo" style="cursor:pointer">'+
  '<div class="banner-cupon-left">'+
   '<div class="banner-cupon-icon">&#127973;</div>'+
   '<div class="banner-cupon-text">'+
    '<strong>8\u00a0% de descuento en suscripciones</strong>'+
    '<span>Aplica el cup\u00f3n al ir al carrito</span>'+
   '</div>'+
  '</div>'+
  '<span class="cupon-code">ANUAL8</span>'+
  '<span class="btn-ghost btn-sm ghost" style="cursor:pointer">Aplicar cup\u00f3n</span>'+
 '</div>'+

 /* SaaS */
 '<div class="sec-heading">'+
  '<span class="sec-heading-label">Plataforma SaaS</span>'+
  '<h2>Suscripciones <em style="font-style:normal;background:linear-gradient(135deg,#C8A45D,#E2C275,#C8A45D);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">360</em></h2>'+
  '<p>Acceso mensual a nuestra plataforma de anal\u00edtica predictiva para exportadores de todos los tama\u00f1os.</p>'+
 '</div>'+
 '<div class="grid" style="margin-bottom:60px" id="grid-saas">'+
  saas.map(function(p){return tarjeta(p,PRODUCTOS.indexOf(p))}).join("")+
 '</div>'+

 /* Servicios */
 '<div class="sec-heading">'+
  '<span class="sec-heading-label">Servicios por proyecto</span>'+
  '<h2>Servicios <em style="font-style:normal;background:linear-gradient(135deg,#C8A45D,#E2C275,#C8A45D);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">Especializados</em></h2>'+
  '<p>Consultor\u00eda y estudios a la medida para empresas con necesidades espec\u00edficas de datos e inteligencia de mercados.</p>'+
 '</div>'+
 '<div class="grid" style="max-width:720px" id="grid-servicios">'+
  servicios.map(function(p){return tarjeta(p,PRODUCTOS.indexOf(p))}).join("")+
 '</div>'+

'</div>'+

/* Cómo funciona */
'<section id="como-funciona" style="background:rgba(11,17,28,0.6);border-top:1px solid rgba(200,164,93,0.1);border-bottom:1px solid rgba(200,164,93,0.1)">'+
'<div class="seccion-bloque">'+
 '<div class="sec-heading">'+
  '<span class="sec-heading-label">Proceso</span>'+
  '<h2>C\u00f3mo <em style="font-style:normal;background:linear-gradient(135deg,#C8A45D,#E2C275,#C8A45D);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">funciona</em></h2>'+
  '<p>En cuatro pasos transformamos fuentes de datos oficiales en predicciones accionables para tu empresa exportadora.</p>'+
 '</div>'+
 '<div class="pasos-grid">'+
  ['<div class="paso-icon">&#128202;</div><div class="paso-num">01</div><h4>Datos oficiales</h4><p>Integramos DIAN, DANE y TRADEMAP para garantizar que cada modelo se alimenta de fuentes verificadas y actualizadas.</p>',
   '<div class="paso-icon">&#129302;</div><div class="paso-num">02</div><h4>Modelo predictivo</h4><p>Nuestros algoritmos de series de tiempo y machine learning identifican patrones y proyectan demanda y precios con MAPE &plusmn;3,8\u00a0%.</p>',
   '<div class="paso-icon">&#128270;</div><div class="paso-num">03</div><h4>Revisi\u00f3n experta</h4><p>Un analista valida los resultados, ajusta par\u00e1metros y contextualiza las predicciones dentro de la coyuntura sectorial.</p>',
   '<div class="paso-icon">&#128196;</div><div class="paso-num">04</div><h4>Informe y tablero</h4><p>Recibes un informe ejecutivo y acceso a tu tablero interactivo para explorar escenarios y tomar decisiones informadas.</p>'
  ].map(function(c){return'<div class="paso-card">'+c+'</div>'}).join("")+
 '</div>'+
'</div></section>'+

/* ¿Por qué ANACO? */
'<section id="por-que">'+
'<div class="seccion-bloque">'+
 '<div class="sec-heading">'+
  '<span class="sec-heading-label">Propuesta de valor</span>'+
  '<h2><em style="font-style:normal;background:linear-gradient(135deg,#C8A45D,#E2C275,#C8A45D);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">\u00bfPor qu\u00e9 ANACO?</em></h2>'+
  '<p>Tres pilares que distinguen nuestra plataforma en el ecosistema de inteligencia comercial para exportadores colombianos.</p>'+
 '</div>'+
 '<div class="porq-grid">'+
  ['<div class="porq-icon">&#128269;</div><h4>Transparencia</h4><p>Cada predicci\u00f3n muestra sus fuentes, m\u00e9tricas de error y nivel de confianza. Sabes exactamente c\u00f3mo se construy\u00f3 cada n\u00famero.</p>',
   '<div class="porq-icon">&#129309;</div><h4>Acompa\u00f1amiento</h4><p>No est\u00e1s solo ante los datos. Nuestro equipo de analistas te apoya en la interpretaci\u00f3n y en la toma de decisiones exportadoras.</p>',
   '<div class="porq-icon">&#9989;</div><h4>Datos verificables</h4><p>Trabajamos exclusivamente con fuentes oficiales &mdash;DIAN, DANE, TRADEMAP&mdash; para que tus decisiones descansen en informaci\u00f3n confiable.</p>'
  ].map(function(c){return'<div class="porq-card">'+c+'</div>'}).join("")+
 '</div>'+
'</div></section>';

/* ---- Inyectar en slots ---- */
document.getElementById("hero-slot").innerHTML=heroHTML;
document.getElementById("franja-slot").innerHTML=franjaHTML;
document.getElementById("catalogo-slot").innerHTML=catalogoHTML;

/* ---- Analytics ---- */
var promo={promotion_id:"ANUAL8",promotion_name:"Descuento del 8 % con cupón ANUAL8",creative_name:"banner_cupon_inicio",creative_slot:"inicio_superior",items:items};
var promoEl=document.getElementById("promo");
if(promoEl){
 promoEl.onclick=function(){CART.aplicarCupon();ANACO.enviarYNavegar("select_promotion",promo,"carrito.html")};
}

/* Grid click tracking */
document.addEventListener("click",function(e){
 var a=e.target.closest("a.card");if(!a)return;
 var i=+a.getAttribute("data-i");
 var datos=Object.assign({},L,{items:[items[i]||items[0]]});
 if(e.ctrlKey||e.metaKey||e.shiftKey){ANACO.enviar("select_item",datos);return}
 e.preventDefault();ANACO.enviarYNavegar("select_item",datos,a.href);
});

/* Tabs panel hero (cosmético) */
document.addEventListener("click",function(e){
 if(!e.target.classList.contains("panel-tab"))return;
 var tabs=e.target.parentElement.querySelectorAll(".panel-tab");
 tabs.forEach(function(t){t.classList.remove("activo")});
 e.target.classList.add("activo");
});

ANACO.enviar("view_item_list",Object.assign({},L,{items:items}));
ANACO.enviar("view_promotion",promo);
})();
