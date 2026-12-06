import './style.css';

const WHATSAPP_NUMBER = '584201354734';

const projects = [
  'eo3awMn2ka0',
  'lRHooU98MrQ',
  'vot_-7_6HlA',
  'uOr0daOJ26I',
  '6lF6g_aaGJs',
  '2BDSGmWgykI',
  'vmue9hrizzA',
  'ktaUqGejA6A',
  'guyeJ7JVbnQ',
  'n-5FEFJ6AYA'
];

const app = document.querySelector('#app');

if (!app) {
  throw new Error('No se encontró #app. Revisa que index.html tenga <div id="app"></div>.');
}

const waLink = (message = 'Hola NITORTM, quiero consultar por tus servicios de edición.') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const videoCard = (id, index) => `
  <article class="project-card" data-project-card>
    <button class="project-thumb" type="button" data-play-video="${id}"
      aria-label="Reproducir proyecto ${index + 1}">
      <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg"
        alt="Miniatura del proyecto ${index + 1}" loading="lazy">
      <span class="thumb-play" aria-hidden="true">▶</span>
      <span class="project-count">${String(index + 1).padStart(2, '0')}</span>
    </button>
    <div class="project-meta">
      <div>
        <h3>Proyecto ${String(index + 1).padStart(2, '0')}</h3>
        <p>FREE FIRE · VIDEO EDITING</p>
      </div>
      <button class="project-open" type="button" data-play-video="${id}"
        aria-label="Abrir proyecto ${index + 1}">↗</button>
    </div>
  </article>
`;

app.innerHTML = `
  <header class="header" id="top">
    <a class="logo" href="#inicio" aria-label="NITORTM, inicio">
      <span class="logo-symbol">N</span>
      <span class="logo-name">NITOR<span>TM</span></span>
    </a>

    <button class="menu-toggle" type="button" aria-label="Abrir navegación"
      aria-expanded="false" aria-controls="siteNav">
      <span></span><span></span><span></span>
    </button>

    <nav class="nav" id="siteNav" aria-label="Navegación principal">
      <a class="nav-link is-active" href="#inicio">Inicio</a>
      <a class="nav-link" href="#trabajos">Portafolio</a>
      <a class="nav-link" href="#servicios">Servicios</a>
      <a class="nav-link" href="#cotizar">Cotizar</a>
      <a class="nav-link" href="#contacto">Contacto</a>
      <a class="nav-cta" href="${waLink()}" target="_blank" rel="noopener noreferrer">
        Hablemos <span>↗</span>
      </a>
    </nav>
  </header>

  <main>
    <section class="hero section-wrap" id="inicio">
      <div class="hero-copy">
        <div class="eyebrow"><span class="live-dot"></span> FREE FIRE VIDEO EDITOR</div>
        <p class="hero-overline">PORTAFOLIO CREATIVO / 2026</p>
        <h1>JUGADAS QUE<br><span>SE HACEN</span><br>NOTAR.</h1>
        <p class="hero-description">
          Edición de contenido de Free Fire para creadores que quieren destacar.
          Clips, Shorts y montajes con ritmo, personalidad y atención al detalle.
        </p>
        <div class="hero-actions">
          <a class="button button-primary" href="#trabajos">Explorar trabajos <span>↗</span></a>
          <a class="button button-ghost" href="#cotizar">Solicitar cotización</a>
        </div>
        <div class="hero-footnote"><span>01</span><i></i> EDICIÓN · CREATIVIDAD · FREE FIRE</div>
      </div>

      <div class="featured-card">
        <div class="featured-topline">
          <span><b class="live-dot"></b> PROYECTO DESTACADO</span>
          <span>PLAY / 001</span>
        </div>
        <button class="featured-video" type="button" data-play-video="${projects[0]}"
          aria-label="Reproducir video destacado">
          <img src="https://i.ytimg.com/vi/${projects[0]}/maxresdefault.jpg"
            onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${projects[0]}/hqdefault.jpg'"
            alt="Vista previa del video destacado">
          <span class="featured-shade"></span>
          <span class="featured-play">▶</span>
          <span class="featured-caption"><b>FREE FIRE</b><small>VER PROYECTO <span>↗</span></small></span>
        </button>
        <div class="featured-bottom"><span>SELECCIÓN DEL PORTAFOLIO</span><span>YOUTUBE SHORTS</span></div>
      </div>
    </section>

    <section class="trust-strip" aria-label="Especialidades">
      <div><strong>FF</strong><span>FREE FIRE</span></div>
      <div><strong>9:16</strong><span>CONTENIDO VERTICAL</span></div>
      <div><strong>01—10</strong><span>PROYECTOS EN PORTAFOLIO</span></div>
      <div><strong>✦</strong><span>EDICIÓN PERSONALIZADA</span></div>
    </section>

    <section class="section-wrap section-block" id="trabajos">
      <div class="section-heading">
        <div>
          <span class="section-label">01 / PORTAFOLIO</span>
          <h2>TRABAJOS <em>DESTACADOS.</em></h2>
          <p>Explora los videos. Selecciona una miniatura para reproducirla sin salir de la página.</p>
        </div>
        <span class="section-index">01 — 10</span>
      </div>

      <div class="portfolio-toolbar">
        <div class="filter-group" role="group" aria-label="Filtrar proyectos">
          <button class="filter-btn active" type="button" data-filter="all">Todos <span>10</span></button>
          <button class="filter-btn" type="button" data-filter="gameplay">Gameplay</button>
          <button class="filter-btn" type="button" data-filter="shorts">Shorts</button>
        </div>
        <span class="toolbar-hint">TOCA UN VIDEO PARA VERLO ↗</span>
      </div>

      <div class="projects-grid">
        ${projects.map(videoCard).join('')}
      </div>
    </section>

    <section class="services-area" id="servicios">
      <div class="section-wrap section-block">
        <div class="section-heading">
          <div>
            <span class="section-label">02 / SERVICIOS</span>
            <h2>¿QUÉ VAMOS A <em>CREAR?</em></h2>
            <p>Elige el tipo de trabajo que se acerque a lo que tienes en mente.</p>
          </div>
        </div>
        <div class="services-grid">
          <article class="service-card">
            <span class="service-number">01</span><span class="service-icon">✦</span>
            <h3>Clips y jugadas</h3>
            <p>Edición de momentos destacados, kills, jugadas y mejores partidas.</p>
            <a href="#cotizar">Cotizar este servicio <span>↗</span></a>
          </article>
          <article class="service-card service-featured">
            <span class="service-number">02</span><span class="service-icon">▣</span>
            <h3>Shorts y contenido vertical</h3>
            <p>Videos verticales preparados para YouTube Shorts, TikTok y Reels.</p>
            <a href="#cotizar">Cotizar este servicio <span>↗</span></a>
          </article>
          <article class="service-card">
            <span class="service-number">03</span><span class="service-icon">◈</span>
            <h3>Montaje personalizado</h3>
            <p>Una edición adaptada a tu idea, referencias, música y estilo visual.</p>
            <a href="#cotizar">Cotizar este servicio <span>↗</span></a>
          </article>
        </div>
      </div>
    </section>

    <section class="quote-section section-wrap section-block" id="cotizar">
      <div class="quote-copy">
        <span class="section-label">03 / COTIZACIÓN</span>
        <h2>CUÉNTAME<br>TU <em>IDEA.</em></h2>
        <p>Completa estos datos para enviarme tu solicitud por WhatsApp. El presupuesto es orientativo: revisaremos el trabajo y acordaremos el precio final antes de empezar.</p>
        <div class="quote-note"><span>✦</span><p><b>¿No sabes cuánto cuesta?</b><br>Selecciona “Necesito una recomendación” y te responderé con una propuesta según tu proyecto.</p></div>
      </div>

      <form class="quote-form" id="quoteForm">
        <div class="form-title"><span>SOLICITUD DE PROYECTO</span><span>FORM / 001</span></div>
        <div class="form-row">
          <div class="field">
            <label for="clientName">Tu nombre *</label>
            <input id="clientName" name="name" type="text" placeholder="Nombre o usuario" maxlength="60" required>
          </div>
          <div class="field">
            <label for="clientPlatform">¿Dónde publicas?</label>
            <select id="clientPlatform" name="platform">
              <option>YouTube</option><option>TikTok</option><option>Instagram</option><option>Varias plataformas</option><option>Otro</option>
            </select>
          </div>
        </div>
        <div class="field">
          <label for="serviceType">Tipo de edición *</label>
          <select id="serviceType" name="service" required>
            <option value="" disabled selected>Selecciona el servicio</option>
            <option>Clips y jugadas de Free Fire</option>
            <option>YouTube Shorts</option>
            <option>TikTok / Reels</option>
            <option>Montaje personalizado</option>
            <option>Paquete de varios videos</option>
            <option>Otro / Quiero asesoría</option>
          </select>
        </div>
        <div class="form-row">
          <div class="field">
            <label for="quantity">Cantidad de videos</label>
            <select id="quantity" name="quantity">
              <option>1 video</option><option>2–3 videos</option><option>4–5 videos</option><option>Más de 5</option><option>Servicio recurrente</option>
            </select>
          </div>
          <div class="field">
            <label for="deadline">¿Cuándo lo necesitas?</label>
            <select id="deadline" name="deadline">
              <option>Sin apuro / flexible</option><option>En 2–3 días</option><option>En una semana</option><option>Fecha por acordar</option>
            </select>
          </div>
        </div>
        <div class="field">
          <label for="budget">Presupuesto aproximado (USD)</label>
          <select id="budget" name="budget">
            <option>Necesito una recomendación</option>
            <option>Menos de $10</option><option>$10–$25</option><option>$25–$50</option>
            <option>$50–$100</option><option>Más de $100</option><option>Prefiero acordarlo contigo</option>
          </select>
        </div>
        <div class="field">
          <label for="details">Cuéntame sobre tu proyecto</label>
          <textarea id="details" name="details" rows="4" maxlength="1000" placeholder="Duración, estilo de edición, referencias, enlaces o cualquier detalle..."></textarea>
        </div>
        <button class="button button-primary submit-button" type="submit">Enviar solicitud por WhatsApp <span>↗</span></button>
        <p class="form-legal">Enviar la solicitud no confirma una reserva ni un precio. Primero conversaremos sobre los detalles.</p>
      </form>
    </section>

    <section class="contact-area" id="contacto">
      <div class="section-wrap contact-inner">
        <div>
          <span class="section-label">04 / CONTACTO</span>
          <h2>¿LISTO PARA<br><em>EMPEZAR?</em></h2>
          <p>Escríbeme directamente. Estoy disponible para conversar sobre tu próximo proyecto.</p>
        </div>
        <div class="contact-box">
          <span class="contact-overline">CONTACTO DIRECTO · VENEZUELA</span>
          <span class="contact-platform">WHATSAPP</span>
          <a class="contact-number" href="${waLink()}" target="_blank" rel="noopener noreferrer">+58 420 135 4734 <span>↗</span></a>
          <a class="button button-primary contact-button" href="${waLink('Hola NITORTM, quiero hablar sobre una edición de Free Fire.')}" target="_blank" rel="noopener noreferrer">Escribir por WhatsApp</a>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <a class="logo" href="#inicio"><span class="logo-symbol">N</span><span class="logo-name">NITOR<span>TM</span></span></a>
    <p>FREE FIRE VIDEO EDITING · PORTFOLIO</p>
    <a href="#top">VOLVER ARRIBA ↑</a>
    <small>© ${new Date().getFullYear()} NITORTM</small>
  </footer>

  <div class="video-modal" id="videoModal" aria-hidden="true" role="dialog" aria-label="Reproductor de video">
    <button class="modal-backdrop" type="button" data-close-modal aria-label="Cerrar reproductor"></button>
    <div class="modal-dialog">
      <button class="modal-close" type="button" data-close-modal aria-label="Cerrar video">✕</button>
      <div class="modal-frame" id="modalFrame"></div>
    </div>
  </div>
`;

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

function closeMenu() {
  nav.classList.remove('nav-open');
  menuButton.classList.remove('menu-open');
  menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('nav-open');
  menuButton.classList.toggle('menu-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

const modal = document.querySelector('#videoModal');
const modalFrame = document.querySelector('#modalFrame');

function openVideo(id) {
  modalFrame.innerHTML = `
    <iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0"
      title="Video de NITORTM" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  modal.classList.add('modal-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-active');
  document.querySelector('.modal-close').focus();
}

function closeVideo() {
  modal.classList.remove('modal-open');
  modal.setAttribute('aria-hidden', 'true');
  modalFrame.replaceChildren();
  document.body.classList.remove('modal-active');
}

document.querySelectorAll('[data-play-video]').forEach(button => {
  button.addEventListener('click', () => openVideo(button.dataset.playVideo));
});
document.querySelectorAll('[data-close-modal]').forEach(button => button.addEventListener('click', closeVideo));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && modal.classList.contains('modal-open')) closeVideo();
});

document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('[data-project-card]').forEach((card, index) => {
      // Las categorías son organizativas y se pueden cambiar cuando se clasifique cada video.
      const category = index % 2 === 0 ? 'gameplay' : 'shorts';
      card.hidden = filter !== 'all' && filter !== category;
    });
  });
});

document.querySelector('#quoteForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const message = [
    '¡Hola NITORTM! Quiero solicitar una cotización.',
    '',
    `Nombre: ${data.get('name')}`,
    `Plataforma: ${data.get('platform')}`,
    `Servicio: ${data.get('service')}`,
    `Cantidad: ${data.get('quantity')}`,
    `Plazo: ${data.get('deadline')}`,
    `Presupuesto aproximado: ${data.get('budget')}`,
    '',
    'Detalles del proyecto:',
    data.get('details')?.trim() || 'No agregué detalles adicionales.'
  ].join('\n');
  window.open(waLink(message), '_blank', 'noopener,noreferrer');
});

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => sectionObserver.observe(section));

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.section-heading, .service-card, .quote-form, .contact-box').forEach(element => {
    element.classList.add('reveal');
    revealObserver.observe(element);
  });
}
