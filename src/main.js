import './style.css';

const WHATSAPP_NUMBER = '584121354734';

const shorts = [
  { id: 'eo3awMn2ka0', title: 'Proyecto 01' },
  { id: 'lRHooU98MrQ', title: 'Proyecto 02' },
  { id: 'vot_-7_6HlA', title: 'Proyecto 03' },
  { id: 'uOr0daOJ26I', title: 'Proyecto 04' },
  { id: '6lF6g_aaGJs', title: 'Proyecto 05' },
  { id: '2BDSGmWgykI', title: 'Proyecto 06' },
  { id: 'vmue9hrizzA', title: 'Proyecto 07' },
  { id: 'ktaUqGejA6A', title: 'Proyecto 08' },
  { id: 'guyeJ7JVbnQ', title: 'Proyecto 09' },
  { id: 'n-5FEFJ6AYA', title: 'Proyecto 10' }
];

const app = document.querySelector('#app');

app.innerHTML = `
  <header class="site-header">
    <a class="brand" href="#inicio" aria-label="NITORTM, inicio">
      <span class="brand-mark">N</span>
      <span>NITOR<span class="brand-accent">TM</span></span>
    </a>

    <button class="menu-toggle" aria-label="Abrir menú" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>

    <nav class="main-nav">
      <a href="#inicio" class="nav-link active">Inicio</a>
      <a href="#trabajos" class="nav-link">Trabajos</a>
      <a href="#servicios" class="nav-link">Servicios</a>
      <a href="#cotizar" class="nav-link">Cotizar</a>
      <a href="#contacto" class="nav-link">Contacto</a>
      <a class="nav-contact" href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener">
        <span>Hablemos</span>
        <span aria-hidden="true">↗</span>
      </a>
    </nav>
  </header>

  <main>
    <section class="hero section" id="inicio">
      <div class="hero-content">
        <div class="eyebrow">
          <span class="status-dot"></span>
          EDITOR DE VIDEO · FREE FIRE
        </div>

        <h1>
          TUS JUGADAS.<br>
          <span class="outline-text">MI EDICIÓN.</span><br>
          OTRO NIVEL.
        </h1>

        <p class="hero-description">
          Edición de videos para Free Fire, contenido vertical y clips
          diseñados para destacar en redes sociales.
        </p>

        <div class="hero-actions">
          <a class="button button-primary" href="#trabajos">
            Ver mis trabajos <span>↗</span>
          </a>
          <a class="button button-secondary" href="#cotizar">
            Solicitar cotización
          </a>
        </div>

        <div class="hero-meta">
          <span>FREE FIRE CONTENT</span>
          <span class="meta-line"></span>
          <span>VIDEO EDITING</span>
        </div>
      </div>

      <div class="featured-panel">
        <div class="featured-top">
          <span class="featured-label">
            <span class="status-dot"></span>
            VIDEO DESTACADO
          </span>
          <span class="featured-number">N.º 01 / PORTFOLIO</span>
        </div>

        <div class="featured-video" id="featuredVideo">
          <img
            src="https://i.ytimg.com/vi/${shorts[0].id}/maxresdefault.jpg"
            alt="Vista previa del video destacado"
            onerror="this.src='https://i.ytimg.com/vi/${shorts[0].id}/hqdefault.jpg'"
          >
          <button class="play-button" id="playFeatured" aria-label="Reproducir video">
            <span>▶</span>
          </button>
          <div class="featured-video-caption">
            <span>FREE FIRE</span>
            <span>PROYECTO DESTACADO</span>
          </div>
        </div>

        <div class="featured-bottom">
          <span>UNA MUESTRA DE MI TRABAJO</span>
          <a href="#trabajos">VER TODOS LOS VIDEOS ↗</a>
        </div>
      </div>
    </section>

    <section class="stats-strip">
      <div><strong>01</strong><span>EDICIÓN CREATIVA</span></div>
      <div><strong>FF</strong><span>FREE FIRE</span></div>
      <div><strong>9:16</strong><span>FORMATO VERTICAL</span></div>
      <div><strong>∞</strong><span>IDEAS Y ESTILOS</span></div>
    </section>

    <section class="section works-section" id="trabajos">
      <div class="section-heading">
        <div>
          <span class="section-kicker">PORTAFOLIO / 001</span>
          <h2>TRABAJOS <span>SELECCIONADOS.</span></h2>
          <p>Una selección de videos y proyectos de edición.</p>
        </div>
        <span class="heading-index">01 — 10</span>
      </div>

      <div class="filter-bar" aria-label="Filtros de trabajos">
        <button class="filter-button active" data-filter="all">Todos</button>
        <button class="filter-button" data-filter="gameplay">Gameplay</button>
        <button class="filter-button" data-filter="shorts">Shorts</button>
      </div>

      <div class="video-grid" id="videoGrid">
        ${shorts.map((video, index) => `
          <article class="video-card" data-category="${index % 2 === 0 ? 'gameplay' : 'shorts'}">
            <button class="video-thumb" data-video="${video.id}" aria-label="Reproducir ${video.title}">
              <img
                src="https://i.ytimg.com/vi/${video.id}/hqdefault.jpg"
                alt="Miniatura de ${video.title}"
                loading="lazy"
              >
              <span class="thumb-play">▶</span>
              <span class="video-index">N.º ${(index + 1).toString().padStart(2, '0')}</span>
            </button>
            <div class="video-info">
              <div>
                <h3>${video.title}</h3>
                <p>FREE FIRE · VIDEO EDITING</p>
              </div>
              <span class="video-arrow">↗</span>
            </div>
          </article>
        `).join('')}
      </div>

      <p class="works-note">
        Los videos se reproducen desde YouTube. Selecciona cualquier proyecto para verlo.
      </p>
    </section>

    <section class="services-section section" id="servicios">
      <div class="section-heading">
        <div>
          <span class="section-kicker">LO QUE PUEDO HACER / 002</span>
          <h2>SERVICIOS <span>DE EDICIÓN.</span></h2>
          <p>Opciones para llevar tus clips y contenido al siguiente nivel.</p>
        </div>
        <span class="heading-index">SERVICES</span>
      </div>

      <div class="services-grid">
        <article class="service-card">
          <span class="service-number">01</span>
          <div class="service-icon">✦</div>
          <h3>Edición de clips</h3>
          <p>Montaje de jugadas, momentos destacados y clips de Free Fire.</p>
          <a href="#cotizar">Consultar servicio ↗</a>
        </article>

        <article class="service-card service-card-featured">
          <span class="service-number">02</span>
          <div class="service-icon">▣</div>
          <h3>Videos para Shorts</h3>
          <p>Contenido vertical pensado para YouTube Shorts, TikTok y Reels.</p>
          <a href="#cotizar">Consultar servicio ↗</a>
        </article>

        <article class="service-card">
          <span class="service-number">03</span>
          <div class="service-icon">◈</div>
          <h3>Edición personalizada</h3>
          <p>Un montaje adaptado a tu idea, referencias y estilo de contenido.</p>
          <a href="#cotizar">Consultar servicio ↗</a>
        </article>
      </div>
    </section>

    <section class="quote-section section" id="cotizar">
      <div class="quote-intro">
        <span class="section-kicker">TRABAJEMOS JUNTOS / 003</span>
        <h2>¿TIENES UN<br><span>PROYECTO?</span></h2>
        <p>
          Cuéntame qué necesitas y cuánto tienes pensado invertir.
          Revisaré los detalles para prepararte una cotización.
        </p>

        <div class="quote-tip">
          <span>✦</span>
          <p>No necesitas conocer el precio exacto. Puedes indicar tu presupuesto aproximado.</p>
        </div>
      </div>

      <form class="quote-form" id="quoteForm">
        <div class="form-heading">
          <span>FORMULARIO DE COTIZACIÓN</span>
          <span>01 / 01</span>
        </div>

        <label for="clientName">Tu nombre</label>
        <input id="clientName" name="name" type="text" placeholder="¿Cómo te llamas?" required maxlength="60">

        <label for="serviceType">¿Qué tipo de edición necesitas?</label>
        <select id="serviceType" name="service" required>
          <option value="" disabled selected>Selecciona un servicio</option>
          <option>Edición de clips de Free Fire</option>
          <option>Video para YouTube Shorts</option>
          <option>Video para TikTok o Reels</option>
          <option>Montaje personalizado</option>
          <option>Otro proyecto</option>
        </select>

        <label for="videoQuantity">¿Cuántos videos necesitas?</label>
        <select id="videoQuantity" name="quantity" required>
          <option value="" disabled selected>Selecciona una cantidad</option>
          <option>1 video</option>
          <option>2 a 3 videos</option>
          <option>4 a 5 videos</option>
          <option>Más de 5 videos</option>
          <option>Trabajo recurrente</option>
        </select>

        <label for="budget">¿Cuál es tu presupuesto aproximado?</label>
        <select id="budget" name="budget" required>
          <option value="" disabled selected>Elige un rango de presupuesto</option>
          <option>Menos de 10 USD</option>
          <option>Entre 10 y 25 USD</option>
          <option>Entre 25 y 50 USD</option>
          <option>Entre 50 y 100 USD</option>
          <option>Más de 100 USD</option>
          <option>Prefiero recibir una recomendación</option>
          <option>Quiero acordar el precio</option>
        </select>

        <label for="deadline">¿Para cuándo lo necesitas?</label>
        <select id="deadline" name="deadline" required>
          <option value="" disabled selected>Selecciona un plazo</option>
          <option>Lo antes posible</option>
          <option>En 2 a 3 días</option>
          <option>En una semana</option>
          <option>Fecha flexible</option>
        </select>

        <label for="projectDetails">Describe tu idea</label>
        <textarea
          id="projectDetails"
          name="details"
          rows="4"
          placeholder="Cuéntame qué tipo de video quieres, duración, referencias o detalles importantes..."
          maxlength="1000"
        ></textarea>

        <button class="button button-primary quote-submit" type="submit">
          Enviar cotización por WhatsApp <span>↗</span>
        </button>

        <p class="form-disclaimer">
          Este formulario no realiza pagos ni confirma una contratación.
          Primero recibiré tu solicitud y podremos conversar sobre el precio.
        </p>
      </form>
    </section>

    <section class="contact-section section" id="contacto">
      <div>
        <span class="section-kicker">CONTACTO / 004</span>
        <h2>HAGAMOS ALGO<br><span>INCREÍBLE.</span></h2>
        <p>¿Tienes una idea? Escríbeme directamente y conversemos sobre tu proyecto.</p>
      </div>

      <div class="contact-card">
        <span class="contact-label">CONTACTO DIRECTO · VENEZUELA</span>
        <strong>WhatsApp</strong>
        <a class="phone-number" href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener">
          +58 412-1354734 ↗
        </a>
        <a class="button button-primary contact-button"
           href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hola NITORTM, estoy interesado en tus servicios de edición de Free Fire.')}"
           target="_blank" rel="noopener">
          Escribir por WhatsApp
        </a>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <a class="brand footer-brand" href="#inicio">
      <span class="brand-mark">N</span>
      <span>NITOR<span class="brand-accent">TM</span></span>
    </a>
    <p>FREE FIRE VIDEO EDITING · PORTFOLIO</p>
    <a href="#inicio">VOLVER ARRIBA ↑</a>
    <span class="copyright">© ${new Date().getFullYear()} NITORTM</span>
  </footer>

  <div class="video-modal" id="videoModal" aria-hidden="true">
    <div class="modal-backdrop" data-close-modal></div>
    <div class="modal-content">
      <button class="modal-close" aria-label="Cerrar video" data-close-modal>✕</button>
      <div class="modal-video-frame" id="modalVideoFrame"></div>
    </div>
  </div>
`;

// Menú móvil
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('nav-open');
  menuToggle.classList.toggle('menu-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-link, .nav-contact').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('nav-open');
    menuToggle.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Video destacado: se reproduce solamente al pulsar
function playVideo(videoId) {
  const modal = document.querySelector('#videoModal');
  const frame = document.querySelector('#modalVideoFrame');

  frame.innerHTML = `
    <iframe
      src="https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0"
      title="Video de NITORTM"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowfullscreen
    ></iframe>
  `;

  modal.classList.add('modal-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-active');
}

function closeVideo() {
  const modal = document.querySelector('#videoModal');
  modal.classList.remove('modal-open');
  modal.setAttribute('aria-hidden', 'true');
  document.querySelector('#modalVideoFrame').innerHTML = '';
  document.body.classList.remove('modal-active');
}

document.querySelector('#playFeatured').addEventListener('click', () => {
  playVideo(shorts[0].id);
});

document.querySelectorAll('.video-thumb').forEach(button => {
  button.addEventListener('click', () => playVideo(button.dataset.video));
});

document.querySelectorAll('[data-close-modal]').forEach(element => {
  element.addEventListener('click', closeVideo);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeVideo();
});

// Filtros de proyectos
document.querySelectorAll('.filter-button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter-button').forEach(item => {
      item.classList.remove('active');
    });

    button.classList.add('active');

    const filter = button.dataset.filter;

    document.querySelectorAll('.video-card').forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

// Formulario de cotización: prepara el mensaje de WhatsApp
document.querySelector('#quoteForm').addEventListener('submit', event => {
  event.preventDefault();

  const form = event.currentTarget;
  const data = new FormData(form);

  const name = data.get('name').trim();
  const service = data.get('service');
  const quantity = data.get('quantity');
  const budget = data.get('budget');
  const deadline = data.get('deadline');
  const details = data.get('details').trim() || 'No especificó detalles adicionales.';

  const message = `
¡Hola NITORTM! Quiero solicitar una cotización.

*Nombre:* ${name}
*Servicio:* ${service}
*Cantidad:* ${quantity}
*Presupuesto aproximado:* ${budget}
*Plazo:* ${deadline}

*Detalles del proyecto:*
${details}

Quedo atento/a a tu respuesta.
  `.trim();

  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, '_blank', 'noopener,noreferrer');
});

// Resaltar la sección visible en el menú
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          'active',
          link.getAttribute('href') === `#${entry.target.id}`
        );
      });
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });

sections.forEach(section => sectionObserver.observe(section));

// Efecto de aparición progresiva
const revealElements = document.querySelectorAll(
  '.section-heading, .service-card, .quote-form, .contact-card'
);

revealElements.forEach(element => element.classList.add('reveal'));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(element => revealObserver.observe(element));
