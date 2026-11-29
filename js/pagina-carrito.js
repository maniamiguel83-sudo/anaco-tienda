(function(){
/* ============================================================
   VISTA CARRITO — Estética Ciber-Industrial de Lujo
   ============================================================ */
var app=document.getElementById("app"),msg="";

function pintar(){
 var c=CART.get(),its=CART.items();UI.badge();

 if(!its.length){
  app.innerHTML=
   '<div class="carrito-vacio">'+
    '<svg width="64" height="64" fill="none" stroke="#38BDF8" stroke-width="1.5" viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>'+
    '<h3>Tu carrito est\u00e1 vac\u00edo</h3>'+
    '<p>A\u00fan no has agregado ning\u00fan servicio.</p>'+
    '<a class="btn-oro" href="index.html">Explorar servicios</a>'+
   '</div>';
  return;
 }

 var total=CART.valor(its),sub=its.reduce(function(s,i){return s+(i.price+(i.discount||0))*i.quantity},0);
 var descuento=sub-total;
 var cuponActivo=!!c.cupon;

 app.innerHTML=
  '<h1 style="font-size:28px;font-weight:800;color:#F0EDE6;margin-bottom:28px;letter-spacing:-.01em">Tu carrito</h1>'+

  /* Items */
  '<div class="caja">'+
   '<h2>Servicios seleccionados</h2>'+
   its.map(function(i){
    return '<div class="fila">'+
     '<div>'+
      '<div class="item-name">'+i.item_name+'</div>'+
      '<div class="item-price">'+UI.fmt(i.price)+' por unidad</div>'+
     '</div>'+
     '<div class="qty">'+
      '<button data-a="menos" data-id="'+i.item_id+'" aria-label="Quitar una unidad" title="Quitar">&#8722;</button>'+
      '<span>'+i.quantity+'</span>'+
      '<button data-a="mas" data-id="'+i.item_id+'" aria-label="Agregar una unidad" title="Agregar">+</button>'+
      '<button data-a="del" data-id="'+i.item_id+'" aria-label="Eliminar" title="Eliminar" style="border-color:rgba(248,113,113,0.3);color:#f87171">&#215;</button>'+
     '</div>'+
    '</div>';
   }).join("")+
  '</div>'+

  /* Cupón */
  '<div class="caja">'+
   '<h2>Cup\u00f3n de descuento</h2>'+
   (cuponActivo
    ? '<div style="display:flex;align-items:center;gap:14px;padding:12px 16px;background:rgba(56,189,248,0.07);border:1px solid rgba(56,189,248,0.25);border-radius:12px">'+
       '<span style="font-size:20px">&#127997;</span>'+
       '<div style="flex:1"><div style="font-size:14px;font-weight:700;color:#38BDF8">Cup\u00f3n <span style="font-family:monospace;letter-spacing:.08em">'+c.cupon+'</span> aplicado</div>'+
       '<div style="font-size:13px;color:#6B7A93">8\u00a0% de descuento &mdash; Ahorro: '+UI.fmt(descuento)+'</div></div>'+
       '<a href="#" id="qc" style="font-size:12px;color:#9BA8BB;text-decoration:underline">Quitar</a>'+
      '</div>'
    : '<div class="cupon-wrap">'+
       '<input type="text" id="cup" placeholder="ANUAL8" style="max-width:220px">'+
       '<button class="btn-oro" id="ac" type="button" style="white-space:nowrap">Aplicar</button>'+
      '</div>'+
       '<div style="font-size:12px;color:#6B7A93;margin-top:8px">&#128161; Usa el cup\u00f3n <span style="font-family:monospace;color:#38BDF8;font-weight:700">ANUAL8</span> para obtener el 8\u00a0% de descuento.</div>'
   )+
   '<div class="msg" style="margin-top:8px">'+msg+'</div>'+
  '</div>'+

  /* Resumen del pedido */
  '<div class="caja">'+
   '<h2>Resumen del pedido</h2>'+
   '<div class="fila"><span>Subtotal</span><span>'+UI.fmt(sub)+'</span></div>'+
   '<div class="fila"><span>Descuento</span><span style="color:#38BDF8">'+(descuento>0?'&#8722;'+UI.fmt(descuento):UI.fmt(0))+'</span></div>'+
   '<div class="fila"><span>Env\u00edo</span><span style="color:#9BA8BB">Incluido</span></div>'+
   '<div class="fila"><span class="total-label">Total</span><span class="total-val">'+UI.fmt(total)+'</span></div>'+
   '<div style="margin-top:20px;display:flex;gap:12px;align-items:center;flex-wrap:wrap">'+
    '<a class="btn-oro" href="checkout.html" style="flex:1;min-width:200px;justify-content:center">Ir al checkout &#8594;</a>'+
    '<a class="btn-ghost" href="index.html">Seguir comprando</a>'+
   '</div>'+
  '</div>';
}

function evento(nombre,id,q){
 var its=CART.items(),it=its.filter(function(x){return x.item_id===id})[0];if(!it)return;
 it=Object.assign({},it,{quantity:q});var d={value:it.price*q,items:[it]};if(CART.get().cupon)d.coupon=CART.CUPON;
 ANACO.enviar(nombre,d);
}

app.onclick=function(e){
 var t=e.target;
 if(t.id==="ac"){
  var v=document.getElementById("cup").value.trim().toUpperCase();
  if(v===CART.CUPON){CART.aplicarCupon();msg=""}else msg="Cup\u00f3n no v\u00e1lido. Prueba con ANUAL8.";
  pintar();return;
 }
 if(t.id==="qc"){e.preventDefault();CART.quitarCupon();pintar();return}
 var a=t.getAttribute&&t.getAttribute("data-a");if(!a)return;var id=t.getAttribute("data-id");
 if(a==="mas"){CART.agregar(id,1);evento("add_to_cart",id,1)}
 else if(a==="menos"){evento("remove_from_cart",id,1);CART.quitar(id,1)}
 else{var q=CART.get().items[id]||0;evento("remove_from_cart",id,q);CART.quitar(id,q)}
 pintar();
};

pintar();
var its=CART.items();
if(its.length){var d={value:CART.valor(its),items:its};if(CART.get().cupon)d.coupon=CART.CUPON;ANACO.enviar("view_cart",d)}
})();
