(function(){
/* ============================================================
   CHECKOUT — Estética Ciber-Industrial de Lujo
   ============================================================ */
var app=document.getElementById("app"),its=CART.items(),cup=CART.get().cupon;
if(!its.length){location.replace("carrito.html");return}
var total=CART.valor(its);

function base(){var o={value:total,items:its};if(cup)o.coupon=CART.CUPON;return o}

var paises=["Colombia","M\u00e9xico","Per\u00fa","Chile","Ecuador","Estados Unidos","Espa\u00f1a","Brasil","Panam\u00e1","Costa Rica"];
var tipo="",modo="Mensual";

ANACO.enviar("begin_checkout",base());

/* Barra de pasos */
function barraSteps(activo){
 return '<div class="checkout-steps">'+
  '<div class="step-item'+(activo===1?" activo":"")+'"><div class="step-num">1</div>Facturaci\u00f3n</div>'+
  '<div class="step-sep"></div>'+
  '<div class="step-item'+(activo===2?" activo":"")+'"><div class="step-num">2</div>Pago simulado</div>'+
 '</div>';
}

/* Resumen lateral */
var sub=its.reduce(function(s,i){return s+(i.price+(i.discount||0))*i.quantity},0);
var descuento=sub-total;
var resumenHTML=
 '<div class="caja">'+
  '<h2>Resumen del pedido</h2>'+
  its.map(function(i){
   return '<div class="fila">'+
    '<span style="font-size:14px;color:#9BA8BB">'+i.item_name+' &times;'+i.quantity+'</span>'+
    '<span style="font-size:14px;color:#F0EDE6">'+UI.fmt(i.price*i.quantity)+'</span>'+
   '</div>';
  }).join("")+
  (descuento>0?'<div class="fila"><span style="font-size:13px;color:#9BA8BB">Descuento (ANUAL8)</span><span style="color:#38BDF8">&#8722;'+UI.fmt(descuento)+'</span></div>':'')+
  '<div class="fila"><span style="color:#9BA8BB">Env\u00edo</span><span style="color:#9BA8BB">Incluido</span></div>'+
  '<div class="fila"><span class="total-label">Total</span><span class="total-val">'+UI.fmt(total)+'</span></div>'+
 '</div>';

function paso1(){
 app.innerHTML=
  '<h1 style="font-size:28px;font-weight:800;color:#F0EDE6;margin-bottom:28px">Checkout</h1>'+
  barraSteps(1)+
  '<div class="checkout-wrap">'+
   '<div>'+
    '<div class="caja">'+
     '<h2>Facturaci\u00f3n</h2>'+
     '<p style="font-size:13px;color:#38BDF8;margin-bottom:16px;font-style:italic">&#9888;&#65039; Simulaci\u00f3n acad\u00e9mica: usa un nombre de empresa ficticio. No ingreses datos reales.</p>'+
     '<label class="l" for="emp">Nombre de la empresa (ficticio)</label>'+
     '<input type="text" id="emp" maxlength="60" placeholder="Exportadora Demo S.A.S.">'+
     '<label class="l" for="pais">Pa\u00eds de la empresa</label>'+
     '<select id="pais">'+paises.map(function(x){return'<option>'+x+'</option>'}).join("")+'</select>'+
     '<label class="l">Modalidad de facturaci\u00f3n</label>'+
     '<label class="op"><input type="radio" name="mod" value="Mensual" checked> Mensual</label>'+
     '<label class="op"><input type="radio" name="mod" value="Anual anticipado"> Anual anticipado</label>'+
     '<div class="msg" id="err"></div>'+
     '<div style="margin-top:20px">'+
      '<button class="btn-oro" id="sig" type="button">Continuar al pago &#8594;</button>'+
     '</div>'+
    '</div>'+
   '</div>'+
   '<div>'+resumenHTML+'</div>'+
  '</div>';
 document.getElementById("sig").onclick=function(){
  if(!document.getElementById("emp").value.trim()){document.getElementById("err").textContent="Escribe un nombre de empresa ficticio.";return}
  tipo=document.getElementById("pais").value==="Colombia"?"Nacional":"Internacional";
  modo=document.querySelector("input[name=mod]:checked").value;
  ANACO.usuario(tipo);
  ANACO.enviar("add_shipping_info",Object.assign(base(),{shipping_tier:tipo+" - "+modo}));
  paso2();
 };
}

function paso2(){
 var ms=["Tarjeta de cr\u00e9dito","PSE","Nequi","PayPal"];
 app.innerHTML=
  '<h1 style="font-size:28px;font-weight:800;color:#F0EDE6;margin-bottom:28px">Checkout</h1>'+
  barraSteps(2)+
  '<div class="checkout-wrap">'+
   '<div>'+
    '<div class="caja">'+
     '<h2>Pago simulado</h2>'+
     '<p style="font-size:13px;color:#38BDF8;margin-bottom:16px;font-style:italic">&#128272; No se pide ni se guarda ning\u00fan dato de pago en esta simulaci\u00f3n acad\u00e9mica.</p>'+
     ms.map(function(m,i){return'<label class="op"><input type="radio" name="pago" value="'+m+'"'+(i?'':' checked')+'> '+m+'</label>'}).join("")+
     '<div style="margin-top:24px;display:flex;gap:12px;align-items:center;flex-wrap:wrap">'+
      '<button class="btn-oro" id="pagar" type="button" style="flex:1;min-width:200px;justify-content:center">Pagar (simulado) &#128274;</button>'+
      '<button class="btn-ghost" id="volver" type="button">&#8592; Volver</button>'+
     '</div>'+
    '</div>'+
   '</div>'+
   '<div>'+resumenHTML+'</div>'+
  '</div>';
 document.getElementById("volver").onclick=paso1;
 document.getElementById("pagar").onclick=function(){
  var pt=document.querySelector("input[name=pago]:checked").value;
  var pedido={transaction_id:"ANACO-"+Date.now().toString(36).toUpperCase()+"-"+Math.random().toString(36).slice(2,6).toUpperCase(),coupon:cup?CART.CUPON:null,tipo_cliente:tipo,items:its,enviado:false};
  try{sessionStorage.setItem("anaco_pedido",JSON.stringify(pedido))}catch(e){}
  CART.vaciar();
  ANACO.enviarYNavegar("add_payment_info",Object.assign(base(),{payment_type:pt}),"gracias.html");
 };
}

paso1();
})();
