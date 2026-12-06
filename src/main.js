import './style.css';

const icon = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  crosshair: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/></svg>'
};

const shorts = [
  { title: 'MONTAGE / HIGHLIGHTS', tag: 'EDICIÓN DINÁMICA', id: '' },
  { title: 'CLIPS PARA REDES', tag: 'SHORTS 9:16', id: '' },
  { title: 'HUMOR / MOMENTOS', tag: 'ENTRETENIMIENTO', id: '' }
];

function shortCard(item, index) {
  const content = item.id
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.id)}" title="${item.title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`
    : `<div class="video-placeholder"><span class="pixel-play">${icon.play}</span><small>SHORT ${String(index+1).padStart(2,'0')}</small><b>VIDEO PRÓXIMAMENTE</b><p>Agrega el ID de tu YouTube Short en <code>src/main.js</code></p></div>`;
  return `<article class="video-card"><div class="video-frame">${content}</div><div class="video-meta"><div><span>${item.tag}</span><h3>${item.title}</h3></div><span class="video-index">0${index+1}</span></div></article>`;
}

document.querySelector('#app').innerHTML = `
<header class="topbar">
  <a class="brand" href="#inicio" aria-label="NITORTM inicio"><span class="brand-mark">N</span><span>NITOR<span class="red">TM</span><small>VIDEO EDITOR</small></span></a>
  <button class="menu-toggle" aria-label="Abrir menú">${icon.menu}</button>
  <nav class="nav">
    <a href="#inicio">INICIO</a><a href="#trabajos">TRABAJOS</a><a href="#estilos">ESTILOS</a><a href="#sobre-mi">SOBRE MÍ</a><a class="nav-cta" href="#contacto">CONTACTO ${icon.arrow}</a>
  </nav>
</header>
<main>
  <section class="hero section" id="inicio">
    <div class="hero-grid"></div><div class="hero-glow"></div>
    <div class="hero-copy">
      <div class="eyebrow"><span class="live-dot"></span> PORTAFOLIO DE EDICIÓN · FREE FIRE</div>
      <h1>EL JUEGO<br>SE VIVE.<br><span>EL CLIP</span><br>SE RECUERDA.</h1>
      <p class="hero-description">Edición de video enfocada en Free Fire. Montajes, highlights y contenido vertical con ritmo, personalidad y estilo propio.</p>
      <div class="hero-actions"><a class="button button-red" href="#trabajos">VER TRABAJOS ${icon.arrow}</a><a class="button button-ghost" href="#sobre-mi">CONOCER AL EDITOR</a></div>
      <div class="hero-stats"><div><b>FREE FIRE</b><small>ESPECIALIDAD</small></div><i></i><div><b>SHORTS</b><small>FORMATO VERTICAL</small></div><i></i><div><b>NITORTM</b><small>CREADOR</small></div></div>
    </div>
    <div class="hero-art">
      <div class="art-ring"></div><div class="art-label label-top">PLAYER // EDITOR</div>
      <img src="/assets/images/nitortm-avatar.png" alt="Avatar ilustrado de NITORTM" class="avatar">
      <div class="rank-chip"><img src="/assets/images/heroic-rank-reference.jpg" alt="Insignia de rango de referencia"><span><small>RANGO / INSPIRACIÓN</small><b>HEROIC STYLE</b></span></div>
      <div class="art-label label-bottom">NTRM_001 — ONLINE</div>
    </div>
    <a class="scroll-cue" href="#trabajos"><span></span> DESLIZA PARA EXPLORAR</a>
  </section>

  <section class="ticker" aria-label="Especialidades"><div>FREE FIRE <b>✦</b> VIDEO EDITING <b>✦</b> HIGHLIGHTS <b>✦</b> BOOYAH MOMENTS <b>✦</b> SHORT FORM <b>✦</b> FREE FIRE <b>✦</b> VIDEO EDITING <b>✦</b></div></section>

  <section class="section work-section" id="trabajos">
    <div class="section-heading"><div><span class="eyebrow">01 / SELECCIÓN DE PROYECTOS</span><h2>TRABAJOS<span class="red">.</span></h2></div><p>Una muestra de ritmo, cortes y creatividad.<br>Los videos finales se conectarán desde YouTube Shorts.</p></div>
    <div class="video-grid">${shorts.map(shortCard).join('')}</div>
    <p class="section-note">${icon.crosshair} LOS REPRODUCTORES SE ACTIVARÁN CUANDO AÑADAS TUS ENLACES DE YOUTUBE.</p>
  </section>

  <section class="section styles-section" id="estilos">
    <div class="section-heading"><div><span class="eyebrow">02 / ARCHIVOS DE EDICIÓN</span><h2>ELIGE TU<br><span class="red">MODO.</span></h2></div><p>Distintas carpetas visuales para organizar el tipo de contenido que edito.</p></div>
    <div class="mode-grid">
      <article class="mode-card mode-heroic"><div class="mode-number">MODE_01</div><div class="mode-symbol"><img src="/assets/images/heroic-rank-reference.jpg" alt="Insignia de rango Heroico"></div><div><span>COMPETITIVO</span><h3>HEROICO</h3><p>Jugadas destacadas, clutch, eliminaciones y momentos de alto impacto.</p></div><span class="mode-arrow">${icon.arrow}</span></article>
      <article class="mode-card mode-pixel"><div class="mode-number">MODE_02</div><div class="folder-wrap"><img src="/assets/images/results-folder-reference.jpg" alt="Carpeta pixel art de resultados"></div><div><span>RESUMEN DE PARTIDA</span><h3>RESULTADOS</h3><p>Recaps, estadísticas, partidas y contenido centrado en el resultado.</p></div><span class="mode-arrow">${icon.arrow}</span></article>
      <article class="mode-card mode-creative"><div class="mode-number">MODE_03</div><div class="creative-symbol">▶<small>REC</small></div><div><span>CREATIVIDAD</span><h3>CLIPS & MEMES</h3><p>Humor, tendencias, subtítulos y edición pensada para redes.</p></div><span class="mode-arrow">${icon.arrow}</span></article>
    </div>
    <div class="pixel-banner"><div class="pixel-copy"><span class="eyebrow">NITORTM SYSTEM // READY</span><h3>¿LISTO PARA VER<br>EL RESULTADO?</h3><p>Presiona Start y explora el portafolio.</p></div><a href="#trabajos" class="start-button"><img src="/assets/images/start-button-crop.png" alt="Botón Start pixel art"></a></div>
  </section>

  <section class="section about-section" id="sobre-mi">
    <div class="about-avatar"><img src="/assets/images/nitortm-avatar.png" alt="Avatar de NITORTM"><span class="avatar-status"><i></i> AVAILABLE FOR PROJECTS</span></div>
    <div class="about-copy"><span class="eyebrow">03 / DETRÁS DE LA EDICIÓN</span><h2>SOY <span class="red">NITORTM.</span></h2><p>Editor enfocado en contenido de Free Fire. Mi objetivo es convertir partidas, ideas y momentos en videos que atrapen desde el primer segundo.</p><div class="tool-tags"><span>FREE FIRE</span><span>SHORTS</span><span>HIGHLIGHTS</span><span>VIDEO EDITING</span></div></div>
  </section>

  <section class="contact-section" id="contacto"><div class="contact-inner"><span class="eyebrow">04 / INICIAR PROYECTO</span><h2>¿TIENES UN CLIP<br>QUE MERECE <span class="red">DESTACAR?</span></h2><p>Hablemos sobre tu próximo video de Free Fire.</p><a class="button button-red" href="mailto:contacto@nitortm.example">CONTACTAR ${icon.arrow}</a><small>CAMBIA EL CORREO Y AGREGA TUS REDES EN src/main.js</small></div></section>
</main>
<footer><a class="brand" href="#inicio"><span class="brand-mark">N</span><span>NITOR<span class="red">TM</span><small>VIDEO EDITOR</small></span></a><p>PORTAFOLIO INDEPENDIENTE · FREE FIRE</p><a href="#inicio">VOLVER ARRIBA ↑</a></footer>
`;

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
