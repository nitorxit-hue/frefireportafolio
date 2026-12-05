# NITORTM — Portafolio de edición Free Fire

Proyecto inicial desarrollado con Vite + HTML/CSS/JavaScript. Está preparado para desplegarse en Vercel desde GitHub.

## Incluye
- Diseño responsive para móvil y escritorio.
- Identidad visual NITORTM en negro, rojo y estética gaming/pixel.
- Las cuatro imágenes que compartiste, guardadas localmente en `public/assets/images/`.
- Secciones de inicio, trabajos, estilos, sobre mí y contacto.
- Tres espacios verticales para integrar YouTube Shorts.
- Navegación móvil y animaciones CSS.

## Ejecutar localmente
1. Instala Node.js LTS.
2. Abre esta carpeta en una terminal.
3. Ejecuta `npm install`.
4. Ejecuta `npm run dev`.
5. Abre la dirección local que indique Vite.

## Añadir YouTube Shorts
Abre `src/main.js` y busca el arreglo `shorts` al principio del archivo.
En cada objeto, cambia `id: ''` por el ID del Short. Ejemplo: para
`https://www.youtube.com/shorts/ABC123xyz`, el ID es `ABC123xyz`.

El sitio utiliza el reproductor incrustado de YouTube en formato vertical.
Asegúrate de que el video permita la inserción desde YouTube Studio.

## Personalizar contacto
En `src/main.js`, busca `mailto:contacto@nitortm.example` y reemplázalo por tu correo real.
Cuando tengas tus redes, se pueden añadir en esa sección.

## Desplegar en Vercel
1. Sube el contenido de esta carpeta a un repositorio de GitHub.
2. En Vercel, importa ese repositorio.
3. Framework Preset: Vite.
4. Build Command: `npm run build`.
5. Output Directory: `dist`.
6. Pulsa Deploy.

## Recursos oficiales y derechos
- Garena Free Fire Brand assets: https://ff.garena.com/en/brand/
- Wallpapers oficiales: https://ff.garena.com/en/wallpaper/
- Ayuda oficial de YouTube para insertar videos: https://support.google.com/youtube/answer/171780

El avatar, la insignia de referencia, la carpeta y el botón Start incluidos en el proyecto son los archivos que proporcionaste. Los demás elementos de interfaz se generan con CSS/SVG. Los recursos de Free Fire son propiedad de sus respectivos titulares; este portafolio debe presentarse como proyecto independiente y no oficial.
