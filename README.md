# NITORTM — Free Fire Video Editor

Landing page responsive para mostrar ediciones de Free Fire y recibir solicitudes de cotización por WhatsApp.

## Incluye
- Dirección visual gaming premium: negro grafito, dorado/naranja, paneles tácticos y elementos visuales suministrados.
- Menú principal inspirado en un menú de juego: Inicio, Portafolio, Modos de edición y Precios.
- Portafolio con filtros y reproductor modal de YouTube.
- Modos de edición: Highlights/Montages, Shorts/Reels y Humor/Memes.
- Selector interactivo de presupuesto: $5, $10, $20, $30, $40, $50 y $60 USD.
- Formulario que prepara un mensaje con nombre, estilo, presupuesto y detalles y abre WhatsApp.
- Número configurado: +58 412-1354734 (wa.me usa 584121354734, sin + ni espacios).
- Diseño responsive para móvil y escritorio, navegación móvil, estados accesibles y soporte para movimiento reducido.

## Importante sobre los precios
Los valores son opciones de presupuesto del cliente, no una promesa de que cualquier edición cueste ese monto. El texto del sitio aclara que el precio final se acuerda según duración, complejidad, material y revisiones.

## Desarrollo
```bash
npm install
npm run dev
```
## Producción
```bash
npm run build
npm run preview
```
En Vercel usa Framework Preset `Vite`, Build Command `npm run build` y Output Directory `dist`.

## Cambiar el WhatsApp
En `src/main.js`, cambia `WHATSAPP_NUMBER`. Debe ser el número internacional solo con dígitos, sin `+`, espacios ni guiones.

## Cambiar videos
Edita el arreglo `videos` al inicio de `src/main.js`. Sustituye los valores `id` por el ID de cada video de YouTube.

## Marca y recursos
NITORTM es un servicio independiente, no oficial ni afiliado a Garena. Free Fire y sus recursos de marca pertenecen a sus respectivos titulares. La página incluye un aviso de no afiliación; para usos comerciales de recursos de marca, revisa los términos y lineamientos oficiales de Garena.
