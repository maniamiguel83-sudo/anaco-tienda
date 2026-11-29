(function(){
/* ============================================================
   DETALLE DE SERVICIO — Estética Ciber-Industrial de Lujo
   ============================================================ */
var app=document.getElementById("app"),id=new URLSearchParams(location.search).get("id"),p=buscarProducto(id);

if(!p){
 app.innerHTML='<div class="caja" style="margin-top:48px;text-align:center"><h3 style="color:#F0EDE6;margin-bottom:12px">Servicio no encontrado</h3><a class="btn-oro" href="index.html">Volver al cat\u00e1logo</a></div>';
 return;
}
document.title=p.nombre+" \u00b7 ANACO";

/* ---- Helpers de visualización ---- */
function chartProyeccion(color){
 var w=320,h=100;
 var main=[[0,80],[50,68],[100,55],[150,60],[200,45],[250,32],[320,20]];
 var marHi=[[150,60],[200,38],[250,24],[320,8]];
 var marLo=[[150,60],[200,52],[250,42],[320,34]];
 function ph(pts){return pts.map(function(p,i){return(i===0?"M":"L")+p[0]+","+p[1]}).join(" ")}
 var cone=ph(marHi)+" L320,34 "+ph(marLo.slice().reverse()).replace("M","L")+" Z";
 var area=ph(main)+" L320,"+h+" L0,"+h+" Z";
 return '<svg viewBox="0 0 '+w+' '+h+'" style="width:100%;max-width:300px;height:auto">'+
  '<defs>'+
   '<linearGradient id="dg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="'+color+'" stop-opacity="0.3"/><stop offset="100%" stop-color="'+color+'" stop-opacity="0"/></linearGradient>'+
   '<linearGradient id="dg2" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#C8A45D" stop-opacity="0"/><stop offset="50%" stop-color="#C8A45D" stop-opacity="0.3"/><stop offset="100%" stop-color="#C8A45D" stop-opacity="0.1"/></linearGradient>'+
  '</defs>'+
  '<path d="'+area+'" fill="url(#dg1)"/>'+
  '<path d="'+cone+'" fill="url(#dg2)"/>'+
  '<line x1="150" y1="0" x2="150" y2="'+h+'" stroke="rgba(200,164,93,0.3)" stroke-width="1" stroke-dasharray="3 3"/>'+
  '<path d="'+ph(main)+'" fill="none" stroke="'+color+'" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'+
  [[0,80],[100,55],[150,60]].map(function(pt){return'<circle cx="'+pt[0]+'" cy="'+pt[1]+'" r="3" fill="'+color+'" opacity="0.8"/>'}).join("")+
  '<circle cx="150" cy="60" r="6" fill="none" stroke="'+color+'" stroke-width="1.5" opacity="0.5"/>'+
 '</svg>';
}

function iconoEntregable(idx){
 return['&#128202;','&#128196;','&#128204;','&#10003;'][idx%4];
}

/* ---- Detectar tipo ---- */
var esSaaS=p.id==="ANA-001"||p.id==="ANA-002"||p.id==="ANA-003";
var esPopular=p.id==="ANA-002";
var colorAcento=esSaaS?"#38BDF8":"#C8A45D";

/* ---- Bloque visual (columna izquierda) ---- */
var visualHTML;
if(esSaaS){
 visualHTML=
  '<div class="det-visual">'+
   '<div class="det-visual-label">&#11036; Proyecci\u00f3n de demanda</div>'+
   '<div class="det-visual-sigla">'+p.sigla+'</div>'+
   chartProyeccion(colorAcento)+
   '<div style="display:flex;gap:24px;margin-top:8px">'+
    '<div style="text-align:center"><div style="font-size:18px;font-weight:800;color:#38BDF8">+14,2&nbsp;%</div><div style="font-size:10px;color:#6B7A93;letter-spacing:.08em;text-transform:uppercase">Demanda</div></div>'+
    '<div style="text-align:center"><div style="font-size:18px;font-weight:800;color:#E2C275">USD&nbsp;4,86</div><div style="font-size:10px;color:#6B7A93;letter-spacing:.08em;text-transform:uppercase">Precio/kg</div></div>'+
    '<div style="text-align:center"><div style="font-size:18px;font-weight:800;color:#9BA8BB">96,2&nbsp;%</div><div style="font-size:10px;color:#6B7A93;letter-spacing:.08em;text-transform:uppercase">Confianza</div></div>'+
   '</div>'+
  '</div>';
}else{
 /* Servicios: esquema de entregables */
 visualHTML=
  '<div class="det-visual">'+
   '<div class="det-visual-label">&#11036; Entregables del proyecto</div>'+
   '<div class="det-visual-sigla">'+p.sigla+'</div>'+
   '<div style="display:flex;flex-direction:column;gap:10px;width:100%;margin-top:8px">'+
    p.incluye.map(function(x,i){
     return '<div style="display:flex;align-items:center;gap:10px;padding:10px 14px;background:rgba(200,164,93,0.07);border:1px solid rgba(200,164,93,0.2);border-radius:10px;font-size:13px;color:#9BA8BB">'+
      '<span style="color:#C8A45D;font-size:16px">'+iconoEntregable(i)+'</span>'+x+'</div>';
    }).join("")+
   '</div>'+
  '</div>';
}

/* ---- Bloque ideal para quién ---- */
var idealTexto={
 "ANA-001":"Exportadores que est\u00e1n explorando nuevos mercados y necesitan datos de demanda sin complejidad operativa.",
 "ANA-002":"Equipos comerciales que exportan con regularidad y requieren pron\u00f3sticos de 6 meses para planificar campa\u00f1as y stocks.",
 "ANA-003":"Grandes exportadores que necesitan modelos predictivos personalizados, usuarios ilimitados y un analista dedicado.",
 "ANA-004":"Empresas con datos dispersos o sin estructura que quieren integrar sus fuentes internas con la plataforma ANACO.",
 "ANA-005":"Empresas con un mercado objetivo espec\u00edfico que necesitan un estudio predictivo completo a la medida."
};

/* ---- HTML completo ---- */
app.innerHTML=
'<div style="padding:48px 0 0">'+
 (esPopular?'<div style="display:inline-flex;align-items:center;gap:8px;background:linear-gradient(135deg,#C8A45D,#E2C275,#C8A45D);color:#0a0d14;border-radius:99px;padding:6px 16px;font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;margin-bottom:20px">&#11088; M\u00e1s popular</div>':'')+
 '<div class="det">'+
  visualHTML+
  '<div class="det-info">'+
   '<div class="cat">'+p.categoria+'</div>'+
   '<h1>'+p.nombre+'</h1>'+
   '<p>'+p.descripcion+'</p>'+
   '<div class="precio-grande">'+UI.fmt(p.precio)+' <small>'+p.unidad+'</small></div>'+
   '<div class="incluye-titulo">Qu\u00e9 incluye</div>'+
   '<ul class="incluye-lista">'+p.incluye.map(function(x){return'<li>'+x+'</li>'}).join("")+'</ul>'+
   '<div class="det-meta"><b>Plazo:</b> '+p.plazo+'<br><b>Modalidad:</b> '+p.modalidad+'</div>'+
   '<div class="ideal-bloque"><strong>&#127919; \u00bfPara qui\u00e9n es ideal?</strong>'+idealTexto[p.id]+'</div>'+
   '<div class="det-acciones">'+
    '<button class="btn-oro" id="add" type="button">Agregar al carrito</button>'+
    '<a class="btn-ghost" href="carrito.html">Ver carrito</a>'+
   '</div>'+
   '<p class="okm" id="ok"></p>'+
  '</div>'+
 '</div>'+
'</div>';

ANACO.enviar("view_item",{value:p.precio,items:[CART.item(p,1,0,false)]});
document.getElementById("add").onclick=function(){
 CART.agregar(p.id,1);var c=CART.get(),it=CART.item(p,1,0,!!c.cupon);
 var d={value:it.price*it.quantity,items:[it]};if(c.cupon)d.coupon=CART.CUPON;
 ANACO.enviar("add_to_cart",d);UI.badge();
 var ok=document.getElementById("ok");
 ok.textContent="\u2714 Agregado al carrito.";
 ok.style.color="#38BDF8";
};
})();
