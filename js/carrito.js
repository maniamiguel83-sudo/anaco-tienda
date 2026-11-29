(function(){
var K="anaco_carrito",CUPON="ANUAL8",DTO=0.08;
function leer(){try{var c=JSON.parse(localStorage.getItem(K));if(c&&c.items)return c}catch(e){}return{items:{},cupon:null}}
function guardar(c){try{localStorage.setItem(K,JSON.stringify(c))}catch(e){}}
var CART=window.CART={
 CUPON:CUPON,
 get:leer,
 agregar:function(id,n){var c=leer();c.items[id]=(c.items[id]||0)+(n||1);guardar(c)},
 quitar:function(id,n){var c=leer(),q=(c.items[id]||0)-(n||1);if(q>0)c.items[id]=q;else delete c.items[id];guardar(c)},
 aplicarCupon:function(){var c=leer();c.cupon=CUPON;guardar(c)},
 quitarCupon:function(){var c=leer();c.cupon=null;guardar(c)},
 vaciar:function(){try{localStorage.removeItem(K)}catch(e){}},
 unidades:function(){var c=leer();return Object.keys(c.items).reduce(function(s,k){return s+c.items[k]},0)},
 item:function(p,q,idx,conCupon){
  var it={item_id:p.id,item_name:p.nombre,item_brand:"ANACO",item_category:p.categoria,price:p.precio,quantity:q,index:idx};
  if(conCupon){var d=Math.round(p.precio*DTO);it.price=p.precio-d;it.discount=d;it.coupon=CUPON}
  return it},
 items:function(){var c=leer(),i=0;return Object.keys(c.items).map(function(id){var p=window.buscarProducto(id);return p?CART.item(p,c.items[id],i++,!!c.cupon):null}).filter(Boolean)},
 valor:function(items){return items.reduce(function(s,i){return s+i.price*i.quantity},0)}
};

/* ---- Logo SVG rediseñado ---- */
var LOGO='<svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true"><path d="M7 35 20 5l13 30" fill="none" stroke="#C8A45D" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><polyline points="11,27 17,22 22,25 30,12" fill="none" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><g fill="#38BDF8"><circle cx="11" cy="27" r="2.5"/><circle cx="17" cy="22" r="2.5"/><circle cx="22" cy="25" r="2.5"/><circle cx="30" cy="12" r="2.5"/></g></svg>';

/* ---- Utilidades UI ---- */
var UI=window.UI={
 fmt:function(n){return new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(n)},
 esc:function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})},
 badge:function(){
  var b=document.getElementById("badge");
  if(!b)return;
  var n=CART.unidades();
  b.textContent=n||"";
  b.style.display=n>0?"inline-flex":"none";
 },
 montar:function(){
  var h=document.getElementById("cab"),f=document.getElementById("pie");
  if(h){
   var n=CART.unidades();
   var carritoLink='<a class="badge-nav" href="carrito.html" aria-label="Ver carrito">'+
    '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>'+
    '<span id="badge" style="display:'+(n>0?'inline-flex':'none')+'">'+n+'</span>'+
    '</a>';
   h.innerHTML=
    '<a class="marca" href="index.html">'+LOGO+'<span>ANACO</span></a>'+
    '<nav>'+
     '<a href="index.html#servicios">Servicios</a>'+
     '<a href="index.html#como-funciona">C\u00f3mo funciona</a>'+
     '<a href="index.html#por-que">\u00bfPor qu\u00e9 ANACO?</a>'+
     carritoLink+
    '</nav>'+
    '<a class="btn-cta-nav" href="index.html#servicios">Empezar con ANACO</a>';
  }
  if(f)f.innerHTML=
   '<p><b>ANACO S.A.S. \u00b7 Anal\u00edtica de Comercio Colombiano</b></p>'+
   '<p>Sitio acad\u00e9mico de simulaci\u00f3n. Los servicios, precios y la plataforma son propuestas acad\u00e9micas sin v\u00ednculo comercial real.</p>'+
   '<p>No procesa pagos ni almacena datos personales. Usa <span style="color:#C8A45D">Google Analytics 4</span> exclusivamente para medir la navegaci\u00f3n de esta simulaci\u00f3n.</p>';
  UI.badge()}
};
UI.montar();
})();
