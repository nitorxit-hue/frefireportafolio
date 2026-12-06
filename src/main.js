import './style.css';

const WHATSAPP_NUMBER = '584121354734';

const icon = {
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 10 6-10 6z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
  zap: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m13 2-3 8h7l-6 12 1-9H5z"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.8a8.6 8.6 0 0 1-12.7 7.6L3 20.5l1.2-4.6A8.6 8.6 0 1 1 20.5 11.8Z"/><path d="M8.5 8.2c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4 0 .6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .3-.2 1.1-.7 1.5-.5.5-1.2.7-1.9.6-1.1-.2-2.5-.9-3.8-2.1-1.4-1.3-2.3-2.8-2.5-3.9-.2-.8.1-1.5.7-2Z"/></svg>'
};

const videos = [
  { title: 'MONTAGE / HIGHLIGHTS', category: 'montajes', tag: 'EDICIÓN DINÁMICA', id: 'eo3awMn2ka0', featured: true },
  { title: 'CLIPS PARA REDES', category: 'shorts', tag: 'FORMATO VERTICAL', id: 'lRHooU98MrQ' },
  { title: 'HUMOR / MOMENTOS', category: 'humor', tag: 'ENTRETENIMIENTO', id: 'vot_-7_6HlA' },
  { title: 'JUGADAS DESTACADAS', category: 'montajes', tag: 'FREE FIRE', id: 'uOr0daOJ26I' },
  { title: 'CONTENIDO SHORTS', category: 'shorts', tag: 'REDES SOCIALES', id: '6lF6g_aaGJs' },
  { title: 'MOMENTOS DE PARTIDA', category: 'humor', tag: 'CLIPS', id: '2BDSGmWgykI' },
  { title: 'HIGHLIGHTS', category: 'montajes', tag: 'GAMEPLAY', id: 'vmue9hrizzA' },
  { title: 'EDICIÓN VERTICAL', category: 'shorts', tag: '9:16', id: 'ktaUqGejA6A' },
  { title: 'CLIPS & MEMES', category: 'humor', tag: 'CREATIVIDAD', id: 'guyeJ7JVbnQ' },
  { title: 'FREE FIRE EDIT', category: 'montajes', tag: 'NITORTM', id: 'n-5FEFJ6AYA' }
];

const app = document.querySelector('#app');

function videoCard(video, index) {
  const thumb = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
  return `
    <article class="work-card reveal" data-category="${video.category}">
      <button class="video-open" type="button" data-video="${video.id}" data-title="${video.title}" aria-label="Reproducir ${video.title}">
        <span class="thumb-wrap"><img src="${thumb}" alt="Miniatura de ${video.title}" loading="lazy" onerror="this.src='/assets/images/heroic-rank-reference.jpg'"><span class="play-disc">${icon.play}</span><span class="card-duration">NITORTM / 0${index + 1}</span></span>
      </button>
      <div class="work-info"><div><span class="work-tag">${video.tag}</span><h3>${video.title}</h3></div><span class="work-number">${String(index + 1).padStart(2, '0')}</span></div>
    </article>`;
}

app.innerHTML = `
<header class="site-header">
  <a class="brand" href="#inicio" aria-label="NITORTM, inicio">
    <span class="brand-symbol">N</span><span class="brand-name">NITOR<span>TM</span><small>FREE FIRE VIDEO EDITOR</small></span>
  </a>
  <button class="menu-toggle" aria-label="Abrir navegación" aria-expanded="false">${icon.menu}</button>
  <nav class="main-nav" aria-label="Navegación principal">
    <a href="#inicio">INICIO</a><a href="#trabajos">PORTAFOLIO</a><a href="#servicios">SERVICIOS</a><a href="#proceso">PROCESO</a><a href="#sobre-mi">SOBRE MÍ</a>
    <a class="nav-contact" href="#contacto">HABLEMOS ${icon.arrow}</a>
  </nav>
</header>

<main>
  <section class="hero" id="inicio">
    <div class="hero-grid"></div><div class="hero-orb"></div>
    <div class="hero-content">
      <div class="status-line"><i></i> PORTAFOLIO INDEPENDIENTE · FREE FIRE</div>
      <p class="hero-kicker">TU PARTIDA. MI EDICIÓN.</p>
      <h1>HAZ QUE<br>SE VEA <span>ÉPICO.</span></h1>
      <p class="hero-lead">Convierto tus mejores jugadas y momentos de Free Fire en videos con ritmo, impacto y personalidad. Contenido pensado para captar la atención desde el primer segundo.</p>
      <div class="hero-buttons"><a class="btn btn-primary" href="#trabajos">EXPLORAR TRABAJOS ${icon.arrow}</a><a class="btn btn-outline" href="#contacto">ENCARGAR UN VIDEO</a></div>
      <div class="hero-proof"><div><b>FREE FIRE</b><small>ESPECIALIDAD</small></div><span></span><div><b>9:16 / SHORTS</b><small>CONTENIDO VERTICAL</small></div><span></span><div><b>NITORTM</b><small>EDITOR</small></div></div>
    </div>
    <div class="hero-visual">
      <div class="visual-frame"><div class="frame-corner corner-a"></div><div class="frame-corner corner-b"></div><div class="visual-grid"></div>
        <img src="/assets/images/nitortm-avatar.png" class="hero-avatar" alt="Avatar de NITORTM">
        <div class="visual-stamp"><span>PLAYER</span><b>01</b><span>EDITOR</span></div>
        <div class="rank-panel"><img src="/assets/images/heroic-rank-reference.jpg" alt="Referencia visual de rango heroico"><div><small>RANK INSPIRED</small><b>HEROIC MODE</b></div><i>↗</i></div>
      </div>
      <div class="visual-caption">NTRM_STUDIO <span>● ONLINE</span></div>
    </div>
    <a class="hero-scroll" href="#trabajos"><span></span> BAJA PARA EXPLORAR</a>
  </section>

  <div class="marquee"><div>FREE FIRE <b>✦</b> VIDEO EDITING <b>✦</b> HIGHLIGHTS <b>✦</b> SHORT FORM CONTENT <b>✦</b> GAMEPLAY <b>✦</b> NITORTM <b>✦</b> FREE FIRE <b>✦</b> VIDEO EDITING <b>✦</b></div></div>

  <section class="section portfolio-section" id="trabajos">
    <div class="section-head"><div><span class="eyebrow">01 — MI TRABAJO</span><h2>PORTA<span>FOLIO.</span></h2></div><p>Una selección de videos y estilos de edición.<br>Reproduce los clips directamente desde aquí.</p></div>
    <div class="portfolio-toolbar"><div class="filter-list" role="group" aria-label="Filtrar videos">
      <button class="filter-btn active" data-filter="todos">TODOS <span>10</span></button>
      <button class="filter-btn" data-filter="montajes">MONTajes</button>
      <button class="filter-btn" data-filter="shorts">SHORTS</button>
      <button class="filter-btn" data-filter="humor">HUMOR / CLIPS</button>
    </div><span class="portfolio-count">SELECTED VIDEOS <b>10</b></span></div>
    <div class="work-grid" id="work-grid">${videos.map(videoCard).join('')}</div>
    <div class="portfolio-foot"><span>${icon.zap} CADA CLIP CUENTA UNA HISTORIA</span><a href="#contacto">QUIERO UN VIDEO ASÍ ${icon.arrow}</a></div>
  </section>

  <section class="services-section section" id="servicios">
    <div class="section-head"><div><span class="eyebrow">02 — QUÉ PUEDO EDITAR</span><h2>ELIGE TU<br><span>ESTILO.</span></h2></div><p>El formato y el ritmo se adaptan a la idea,<br>la plataforma y el material que tengas.</p></div>
    <div class="service-grid">
      <article class="service-card service-featured"><div class="service-top"><span>01 / COMPETITIVO</span><span class="service-icon">${icon.zap}</span></div><div class="service-art art-rank"><img src="/assets/images/heroic-rank-reference.jpg" alt="Estética de rango heroico"></div><h3>HIGHLIGHTS<br>& MONTAGES</h3><p>Jugadas destacadas, clutch, eliminaciones, transiciones y sincronización con música.</p><a href="#contacto">CONSULTAR EDICIÓN ${icon.arrow}</a></article>
      <article class="service-card"><div class="service-top"><span>02 / REDES</span><span class="service-icon">9:16</span></div><div class="service-art art-folder"><img src="/assets/images/results-folder-reference.jpg" alt="Carpeta visual de proyectos"></div><h3>SHORTS<br>& REELS</h3><p>Videos verticales con cortes ágiles, subtítulos y una estructura que mantiene el ritmo.</p><a href="#contacto">CONSULTAR EDICIÓN ${icon.arrow}</a></article>
      <article class="service-card"><div class="service-top"><span>03 / CREATIVO</span><span class="service-icon">REC</span></div><div class="service-art art-edit"><div class="timeline"><i></i><i></i><i></i><i></i><i></i></div><b>CLIP<br>LAB.</b></div><h3>HUMOR<br>& MEMES</h3><p>Momentos divertidos, zooms, efectos, memes y edición con personalidad.</p><a href="#contacto">CONSULTAR EDICIÓN ${icon.arrow}</a></article>
    </div>
    <p class="service-note">Cada proyecto se conversa según duración, complejidad y material disponible. No hay precios inventados: solicita una cotización.</p>
  </section>

  <section class="process-section section" id="proceso">
    <div class="section-head"><div><span class="eyebrow">03 — CÓMO TRABAJAMOS</span><h2>DEL CLIP<br><span>AL BOOYAH.</span></h2></div><p>Un proceso simple para que sepas<br>qué ocurre con tu proyecto.</p></div>
    <div class="process-grid">
      <article class="process-step"><span class="step-no">01</span><div class="step-line"></div><h3>ME CONTACTAS</h3><p>Me cuentas qué video necesitas, para qué plataforma y qué estilo buscas.</p></article>
      <article class="process-step"><span class="step-no">02</span><div class="step-line"></div><h3>REVISAMOS EL CLIP</h3><p>Conversamos sobre tus archivos, referencias, duración y detalles de la edición.</p></article>
      <article class="process-step"><span class="step-no">03</span><div class="step-line"></div><h3>EDICIÓN</h3><p>Preparo el montaje con el enfoque acordado para tu contenido.</p></article>
      <article class="process-step"><span class="step-no">04</span><div class="step-line"></div><h3>ENTREGA</h3><p>Recibes el resultado final según lo conversado para tu publicación.</p></article>
    </div>
  </section>

  <section class="about-section section" id="sobre-mi">
    <div class="about-visual"><div class="about-image-wrap"><img src="/assets/images/nitortm-avatar.png" alt="Avatar de NITORTM"></div><div class="about-tag"><i></i> AVAILABLE FOR PROJECTS</div><div class="about-index">NTRM / 001</div></div>
    <div class="about-copy"><span class="eyebrow">04 — DETRÁS DE LA EDICIÓN</span><h2>SOY<br><span>NITORTM.</span></h2><p>Me enfoco en la edición de contenido de Free Fire. La idea es que tus partidas no se queden guardadas en la galería: quiero ayudarte a convertirlas en clips que transmitan la emoción del momento.</p><p class="about-secondary">Cada video tiene su propio ritmo. Por eso primero entiendo qué quieres mostrar y después buscamos el estilo adecuado.</p><div class="skill-pills"><span>FREE FIRE</span><span>HIGHLIGHTS</span><span>SHORTS</span><span>MEMES</span><span>VIDEO EDITING</span></div><a class="text-link" href="#contacto">HABLEMOS DE TU IDEA ${icon.arrow}</a></div>
  </section>

  <section class="faq-section section">
    <div class="section-head"><div><span class="eyebrow">05 — DUDAS FRECUENTES</span><h2>ANTES DE<br><span>EMPEZAR.</span></h2></div><p>Información rápida para resolver<br>las preguntas más comunes.</p></div>
    <div class="faq-list">
      <details><summary>¿Qué tipo de videos editas?<span>+</span></summary><p>Contenido de Free Fire: highlights, montajes, Shorts, clips, humor y videos verticales para redes.</p></details>
      <details><summary>¿Cómo te envío mis clips?<span>+</span></summary><p>Al contactarme por WhatsApp coordinamos el método para compartir tus archivos y referencias.</p></details>
      <details><summary>¿Cuánto cuesta una edición?<span>+</span></summary><p>Depende de la duración, el estilo y la complejidad. Escríbeme con tu idea para conversar una cotización antes de comenzar.</p></details>
      <details><summary>¿Puedo enviarte una referencia?<span>+</span></summary><p>Sí. Puedes compartir videos de ejemplo, música o una descripción del resultado que buscas.</p></details>
    </div>
  </section>

  <section class="contact-section" id="contacto">
    <div class="contact-glow"></div><div class="contact-inner">
      <span class="eyebrow">06 — INICIAR PROYECTO</span><p class="contact-kicker">¿TIENES UNA JUGADA INCREÍBLE?</p>
      <h2>VAMOS A<br><span>EDITARLA.</span></h2>
      <p class="contact-intro">Cuéntame qué tienes en mente y preparemos tu próximo video.</p>
      <form class="contact-form" id="quote-form">
        <label>¿CÓMO TE LLAMAS?<input name="name" type="text" placeholder="Tu nombre o nickname" maxlength="60" required></label>
        <label>¿QUÉ NECESITAS?<select name="type" required><option value="">Selecciona un estilo</option><option>Highlights / Montage</option><option>Shorts / Reels</option><option>Humor / Memes</option><option>Otro tipo de edición</option></select></label>
        <label class="form-wide">CUÉNTAME TU IDEA<textarea name="message" rows="3" maxlength="500" placeholder="Duración aproximada, plataforma, referencias o cualquier detalle..."></textarea></label>
        <button class="btn btn-primary form-submit" type="submit">ENVIAR POR WHATSAPP ${icon.whatsapp}</button>
      </form>
      <p class="contact-direct">También puedes escribirme directamente.</p>
      <a class="direct-wa" href="https://wa.me/584201354734" target="_blank" rel="noopener">${icon.whatsapp} +58 420 135 4734</a>
    </div>
  </section>
</main>
<footer class="site-footer"><a class="brand" href="#inicio"><span class="brand-symbol">N</span><span class="brand-name">NITOR<span>TM</span><small>FREE FIRE VIDEO EDITOR</small></span></a><p>PORTAFOLIO INDEPENDIENTE · NO OFICIAL DE GARENA</p><a href="#inicio">VOLVER ARRIBA ↑</a><small class="copyright">© <span id="year"></span> NITORTM. TODOS LOS DERECHOS RESERVADOS.</small></footer>

<a class="floating-wa" href="https://wa.me/584201354734" target="_blank" rel="noopener" aria-label="Contactar por WhatsApp">${icon.whatsapp}</a>
<div class="video-modal" id="video-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Reproductor de video"><button class="modal-close" aria-label="Cerrar video">${icon.close}</button><div class="modal-content"><p id="modal-title">NITORTM VIDEO</p><div class="modal-frame" id="modal-frame"></div></div></div>
`;

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.innerHTML = isOpen ? icon.close : icon.menu;
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.innerHTML = icon.menu;
}));

document.querySelectorAll('.filter-btn').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('.filter-btn.active')?.classList.remove('active');
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.work-card').forEach(card => {
      card.hidden = filter !== 'todos' && card.dataset.category !== filter;
    });
  });
});

const modal = document.querySelector('#video-modal');
const modalFrame = document.querySelector('#modal-frame');
const modalTitle = document.querySelector('#modal-title');
function closeModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  modalFrame.innerHTML = '';
  document.body.classList.remove('modal-lock');
}
document.querySelectorAll('.video-open').forEach(button => button.addEventListener('click', () => {
  const id = button.dataset.video;
  modalTitle.textContent = button.dataset.title || 'NITORTM VIDEO';
  modalFrame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="${modalTitle.textContent}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-lock');
}));
document.querySelector('.modal-close').addEventListener('click', closeModal);
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });

document.querySelector('#quote-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = String(data.get('name') || '').trim();
  const type = String(data.get('type') || '').trim();
  const message = String(data.get('message') || '').trim();
  const text = `¡Hola NITORTM! Quiero consultar una edición de Free Fire.%0A%0A*Nombre:* ${encodeURIComponent(name)}%0A*Tipo de video:* ${encodeURIComponent(type)}%0A*Mi idea:* ${encodeURIComponent(message || 'Quiero conversar sobre una edición.')}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener,noreferrer');
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal, .service-card, .process-step, .about-copy, .faq-list').forEach(el => observer.observe(el));
document.querySelector('#year').textContent = new Date().getFullYear();
