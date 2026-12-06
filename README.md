# NITORTM — Portafolio Free Fire (versión mejorada)

Proyecto Vite + JavaScript + CSS, listo para GitHub y Vercel.

## Qué incluye
- Diseño responsive en negro, rojo y blanco que conserva la identidad NITORTM.
- Galería de 10 videos con miniaturas de YouTube, filtros y reproductor emergente.
- Servicios, proceso de trabajo, presentación, preguntas frecuentes y contacto.
- Formulario de cotización que prepara el mensaje en WhatsApp.
- Botón flotante de WhatsApp y navegación móvil.
- Animaciones suaves y soporte para usuarios que prefieren movimiento reducido.
- Conserva las imágenes originales dentro de `public/assets/images/`.

## Contacto
El WhatsApp configurado en `src/main.js` es `+58 420 135 4734`.
Para cambiarlo, modifica `WHATSAPP_NUMBER` (solo dígitos, con código de país).

## Videos
Los 10 IDs de YouTube se encuentran en el arreglo `videos` al principio de `src/main.js`.
Para cambiar un video, reemplaza el valor `id` por el identificador del video de YouTube.
Ejemplo: `https://www.youtube.com/shorts/ABC123xyz` → `id: 'ABC123xyz'`.
Si un video no permite inserción, activa la opción de permitir inserción en YouTube Studio o utiliza otro video público.

## Desarrollo local
```bash
npm install
npm run dev
```

## Compilar
```bash
npm run build
npm run preview
```

## Vercel
- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`

## Publicación en GitHub
Reemplaza el contenido del repositorio con los archivos de esta carpeta. No subas `node_modules` ni `dist`; Vercel los genera durante el despliegue.

## Nota
NITORTM es un portafolio independiente y no oficial de Garena/Free Fire. Las marcas, personajes y recursos de terceros pertenecen a sus respectivos titulares.
