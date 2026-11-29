# ANACO · Tienda ficticia para el laboratorio de GA4

Sitio académico de simulación (Universidad del Tolima). ANACO S.A.S. ("Analítica de Comercio Colombiano") es una empresa ficticia. Solo HTML, CSS y JavaScript puros: sin servidor, sin base de datos, sin pagos reales y sin recolectar datos personales.

## Estructura
- `index.html` catálogo · `producto.html?id=ANA-001` detalle · `carrito.html` · `checkout.html` (2 pasos) · `gracias.html`
- `css/estilos.css` estilo Ciber-Industrial de Lujo
- `js/config.js` **único archivo que debes editar**
- `js/productos.js`, `js/carrito.js`, `js/analytics.js` (GA4 + Monitor de eventos) y un `.js` por página

## Cómo conectar tu GA4
1. En GA4 ve a Administrar > Flujos de datos > tu flujo web y copia el ID `G-...`.
2. Abre `js/config.js` y reemplaza `G-XXXXXXXXXX` por tu ID.
3. Deja `DEBUG_MODE: true` para ver los eventos en Administrar > DebugView; ponlo en `false` para el modo normal.
Sin ID válido no se envía nada a Google: el Monitor de eventos (derecha) muestra igualmente cada evento.

## Probar en local
`python3 -m http.server 8000` y abre http://localhost:8000

## Eventos medidos (moneda COP)
`view_item_list`, `view_promotion`, `select_promotion`, `select_item`, `view_item`, `add_to_cart`, `remove_from_cart`, `view_cart`, `begin_checkout`, `add_shipping_info` (shipping_tier: Nacional/Internacional - Mensual/Anual anticipado), `add_payment_info`, `purchase` (una vez por pedido, shipping = 0). La propiedad de usuario `tipo_cliente` se fija al confirmar la facturación y antes de `purchase`.

Con cupón ANUAL8 los ítems llevan `price` con descuento, `discount` por unidad y `coupon`. Los eventos del catálogo y del detalle usan el precio de lista.
La modalidad "Anual anticipado" solo se mide (en `shipping_tier`); no cambia los precios.

## Monitor de eventos
Panel de 380 px a la derecha (abajo, 300 px, en pantallas menores de 820 px). Muestra estado de conexión, origen UTM y los últimos 12 eventos. "Simular nuevo visitante" borra cookies `_ga*`, carrito y sessionStorage.

## Publicar
Sube la carpeta a un repositorio de GitHub y conéctalo en Vercel con Framework Preset = Other (sin comando de build ni carpeta de salida).
