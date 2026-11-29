(function(){
/* ============================================================
   GRACIAS — Estética Ciber-Industrial de Lujo
   ============================================================ */
var app=document.getElementById("app"),o=null;
try{o=JSON.parse(sessionStorage.getItem("anaco_pedido"))}catch(e){}

if(!o){
 app.innerHTML=
  '<div class="gracias-wrap">'+
   '<div class="caja" style="text-align:center;padding:48px 32px">'+
    '<div style="font-size:48px;margin-bottom:16px">&#10067;</div>'+
    '<h2 style="font-size:22px;color:#F0EDE6;margin-bottom:12px">No hay un pedido reciente</h2>'+
    '<p style="color:#9BA8BB;margin-bottom:24px">Es posible que ya se haya procesado esta p\u00e1gina o que el pedido haya expirado.</p>'+
    '<a class="btn-oro" href="index.html">Volver al cat\u00e1logo</a>'+
   '</div>'+
  '</div>';
 return;
}

var valor=CART.valor(o.items);
ANACO.usuario(o.tipo_cliente);

if(!o.enviado){
 var p={transaction_id:o.transaction_id,affiliation:"ANACO",value:valor,shipping:0,tipo_cliente:o.tipo_cliente,items:o.items};
 if(o.coupon)p.coupon=o.coupon;
 ANACO.enviar("purchase",p);
 o.enviado=true;try{sessionStorage.setItem("anaco_pedido",JSON.stringify(o))}catch(e){}
}

var sub=o.items.reduce(function(s,i){return s+(i.price+(i.discount||0))*i.quantity},0);
var descuento=sub-valor;

app.innerHTML=
'<div class="gracias-wrap">'+
 '<div class="gracias-icon">&#127881;</div>'+
 '<div class="caja">'+
  '<div style="text-align:center;margin-bottom:28px">'+
   '<h1 style="font-size:28px;font-weight:800;color:#F0EDE6;margin-bottom:8px">&#161;Gracias por tu compra simulada!</h1>'+
   '<p style="color:#9BA8BB;font-size:14px">Esta es una simulaci\u00f3n acad\u00e9mica. No se realiz\u00f3 ning\u00fan cobro real.</p>'+
  '</div>'+
  /* ID del pedido */
  '<div style="background:rgba(56,189,248,0.07);border:1px solid rgba(56,189,248,0.25);border-radius:12px;padding:14px 20px;margin-bottom:20px">'+
   '<div style="font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#38BDF8;margin-bottom:4px">N\u00famero de pedido</div>'+
   '<div style="font-family:ui-monospace,monospace;font-size:16px;color:#F0EDE6;letter-spacing:.05em">'+UI.esc(o.transaction_id)+'</div>'+
   '<div style="font-size:12px;color:#6B7A93;margin-top:4px">Cliente: '+UI.esc(o.tipo_cliente)+(o.coupon?' &middot; Cup\u00f3n: <span style="color:#38BDF8;font-family:monospace">'+o.coupon+'</span>':'')+'</div>'+
  '</div>'+
  /* Items */
  o.items.map(function(i){
   return '<div class="fila"><span style="color:#9BA8BB">'+UI.esc(i.item_name)+' &times;'+i.quantity+'</span><span style="color:#F0EDE6">'+UI.fmt(i.price*i.quantity)+'</span></div>';
  }).join("")+
  (descuento>0?'<div class="fila"><span style="color:#9BA8BB">Descuento ('+o.coupon+')</span><span style="color:#38BDF8">&#8722;'+UI.fmt(descuento)+'</span></div>':'')+
  '<div class="fila"><span style="color:#9BA8BB">Env\u00edo</span><span style="color:#9BA8BB">Incluido</span></div>'+
  '<div class="fila"><span class="total-label">Total</span><span class="total-val">'+UI.fmt(valor)+'</span></div>'+
  '<div style="margin-top:28px;display:flex;gap:12px;flex-wrap:wrap">'+
   '<a class="btn-oro" href="index.html">Volver al cat\u00e1logo</a>'+
   '<a class="btn-ghost" href="carrito.html">Ver carrito</a>'+
  '</div>'+
 '</div>'+
 '<p style="text-align:center;font-size:12px;color:#6B7A93;margin-top:16px">Simulaci\u00f3n acad\u00e9mica &middot; ANACO S.A.S. &middot; No se realiz\u00f3 ning\u00fan cobro</p>'+
'</div>';
})();
