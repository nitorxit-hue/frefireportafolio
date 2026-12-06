import './style.css';

const WHATSAPP_NUMBER = '584121354734';
const waLink = (message = '¡Hola NITORTM! Quiero cotizar una edición de Free Fire.') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const icon = {
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 10 6-10 6z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.8a8.6 8.6 0 0 1-12.7 7.6L3 20.5l1.2-4.6A8.6 8.6 0 1 1 20.5 11.8Z"/><path d="M8.5 8.2c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4 0 .6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .3-.2 1.1-.7 1.5-.5.5-1.2.7-1.9.6-1.1-.2-2.5-.9-3.8-2.1-1.4-1.3-2.3-2.8-2.5-3.9-.2-.8.1-1.5.7-2Z"/></svg>'
};

const videos = [
  {title:'MONTAGE / HIGHLIGHTS',type:'montajes',tag:'COMPETITIVO',id:'eo3awMn2ka0'},
  {title:'CLIPS PARA REDES',type:'shorts',tag:'FORMATO VERTICAL',id:'lRHooU98MrQ'},
  {title:'HUMOR / MOMENTOS',type:'humor',tag:'ENTRETENIMIENTO',id:'vot_-7_6HlA'},
  {title:'JUGADAS DESTACADAS',type:'montajes',tag:'FREE FIRE',id:'uOr0daOJ26I'},
  {title:'CONTENIDO SHORTS',type:'shorts',tag:'REDES SOCIALES',id:'6lF6g_aaGJs'},
  {title:'MOMENTOS DE PARTIDA',type:'humor',tag:'CLIPS',id:'2BDSGmWgykI'},
  {title:'HIGHLIGHTS',type:'montajes',tag:'GAMEPLAY',id:'vmue9hrizzA'},
  {title:'EDICIÓN VERTICAL',type:'shorts',tag:'9:16',id:'ktaUqGejA6A'},
  {title:'CLIPS & MEMES',type:'humor',tag:'CREATIVIDAD',id:'guyeJ7JVbnQ'},
  {title:'FREE FIRE EDIT',type:'montajes',tag:'NITORTM',id:'n-5FEFJ6AYA'}
];
const prices = [5,10,20,30,40,50,60];
const app = document.querySelector('#app');

function card(video,index){
  return `<article class="video-card" data-category="${video.type}">
    <button class="video-trigger" data-video="${video.id}" data-title="${video.title}" aria-label="Reproducir ${video.title}">
      <span class="video-thumb"><img loading="lazy" src="https://i.ytimg.com/vi/${video.id}/hqdefault.jpg" alt="Miniatura de ${video.title}"><span class="play">${icon.play}</span><span class="clip-index">NTRM / 0${index+1}</span></span>
    </button>
    <div class="video-meta"><div><small>${video.tag}</small><h3>${video.title}</h3></div><span>0${index+1}</span></div>
  </article>`;
}

app.innerHTML = `
<header class="header">
 <a class="brand" href="#inicio"><span class="brand-mark">N</span><span>NITOR<small>FREE FIRE EDITOR</small></span></a>
 <button class="menu-toggle" aria-label="Abrir menú" aria-expanded="false">${icon.menu}</button>
 <nav class="nav">
  <a href="#inicio">INICIO</a><a href="#trabajos">PORTAFOLIO</a><a href="#modos">MODOS DE EDICIÓN</a><a href="#tarifas">PRECIOS</a><a href="#contacto" class="nav-cta">COTIZAR ${icon.arrow}</a>
 </nav>
</header>
<main>
<section class="hero" id="inicio">
 <div class="hero-bg"></div><div class="hero-shade"></div><div class="hero-grid"></div>
 <div class="hero-copy">
  <div class="eyebrow"><i></i> NITORTM STUDIO <b>·</b> FREE FIRE CONTENT</div>
  <div class="hero-brandline"><img src="/assets/images/free-fire-logo.webp" alt="Free Fire"><span>TU GRABACION, CON LA MEJOR EDICION</span></div>
  <h1>NO ES SOLO<br>JUGAR. ES <em>IMPACTAR.</em></h1>
  <p class="hero-desc">Transformo tus mejores partidas en montajes, highlights y clips con ritmo, efectos y una identidad visual que se hace notar.</p>
  <div class="hero-actions"><a class="btn btn-gold" href="#tarifas">ELIGE TU PRESUPUESTO ${icon.arrow}</a><a class="btn btn-ghost" href="#trabajos">${icon.play} VER EDICIONES</a></div>
  <div class="hero-stats"><div><b>01</b><span>ESTILO PROPIO</span></div><div><b>9:16</b><span>LISTO PARA REDES</span></div><div><b>24/7</b><span>COTIZA POR WHATSAPP</span></div></div>
 </div>
 <div class="hero-character"><div class="character-ring"></div><img src="/assets/images/freefire-character.png" alt="Personaje de Free Fire con capucha y máscara"><div class="rank-chip"><img src="/assets/images/rank-v.webp" alt="Insignia de rango"><span><small>RANK UP YOUR CONTENT</small><b>HEROIC ENERGY</b></span></div><div class="hero-coordinate">NTRM // 001<br><span>BERMUDA SECTOR</span></div></div>
 <div class="hero-bottom"><span>SCROLL TO EXPLORE</span><span>VENEZUELA · WORLDWIDE CLIENTS</span></div>
</section>
<div class="ticker"><div>FREE FIRE <b>✦</b> VIDEO EDITING <b>✦</b> HIGHLIGHTS <b>✦</b> MONTAGES <b>✦</b> SHORTS & REELS <b>✦</b> NITORTM <b>✦</b> </div></div>

<section class="section portfolio" id="trabajos">
 <div class="section-heading"><div><span class="section-tag">01 / SELECTED WORK</span><h2>PORTA<span>FOLIO.</span></h2></div><p>Ediciones para que cada baja,<br>jugada y momento tenga presencia.</p></div>
 <div class="filters"><div class="filter-group"><button class="filter active" data-filter="todos">TODOS</button><button class="filter" data-filter="montajes">MONTAGES</button><button class="filter" data-filter="shorts">SHORTS</button><button class="filter" data-filter="humor">HUMOR / CLIPS</button></div><span>10 CLIPS <i>●</i> PLAY TO PREVIEW</span></div>
 <div class="video-grid">${videos.map(card).join('')}</div>
 <div class="portfolio-foot"><span>¿TIENES UNA IDEA EN MENTE?</span><a href="#contacto">HAGÁMOSLA REALIDAD ${icon.arrow}</a></div>
</section>

<section class="modes section" id="modos">
 <div class="section-heading"><div><span class="section-tag">02 / CHOOSE YOUR MODE</span><h2>ESCOGE TU<br><span>ESTILO.</span></h2></div><p>No todos los clips necesitan la misma energía.<br>Elige el enfoque que va con tu gameplay.</p></div>
 <div class="mode-grid">
  <article class="mode-card mode-main"><div class="mode-number">MODE 01</div><div class="mode-icon">⚡</div><h3>HIGHLIGHTS<br>& MONTAGES</h3><p>Clutch, headshots, eliminaciones, sincronización musical, transiciones y efectos de impacto.</p><a href="#tarifas" data-style="Highlights / Montage">ELEGIR ESTE ESTILO ${icon.arrow}</a></article>
  <article class="mode-card"><div class="mode-number">MODE 02</div><div class="mode-icon">▣</div><h3>SHORTS<br>& REELS</h3><p>Formato vertical, cortes ágiles, subtítulos y ritmo pensado para captar atención.</p><a href="#tarifas" data-style="Shorts / Reels">ELEGIR ESTE ESTILO ${icon.arrow}</a></article>
  <article class="mode-card"><div class="mode-number">MODE 03</div><div class="mode-icon">✳</div><h3>MEMES<br>& MOMENTOS</h3><p>Humor, zooms, sonidos, memes y recursos visuales para darle personalidad a tus clips.</p><a href="#tarifas" data-style="Humor / Memes">ELEGIR ESTE ESTILO ${icon.arrow}</a></article>
 </div>
</section>

<section class="pricing section" id="tarifas">
 <div class="section-heading"><div><span class="section-tag">03 / YOUR BUDGET, YOUR EDIT</span><h2>ARMA TU<br><span>COTIZACIÓN.</span></h2></div><p>Selecciona cuánto quieres invertir.<br>Te responderé con una propuesta según tu idea.</p></div>
 <div class="pricing-layout">
  <div class="price-panel">
   <div class="panel-top"><span>01 — SELECCIONA TU PRESUPUESTO</span><span class="live-dot">● ONLINE</span></div>
   <p class="price-help">¿Cuánto tienes pensado invertir por tu video?</p>
   <div class="price-options" role="group" aria-label="Seleccionar presupuesto">
    ${prices.map((p,i)=>`<button class="price-option ${i===0?'selected':''}" type="button" data-price="${p}" aria-pressed="${i===0}"><small>${i===0?'STARTER':i===1?'BASIC':i===2?'PLUS':i===3?'PRO':i===4?'ELITE':i===5?'MASTER':'LEGEND'}</small><strong><sup>$</sup>${p}</strong><span>USD</span></button>`).join('')}
   </div>
   <div class="selected-summary"><span>PRESUPUESTO SELECCIONADO</span><strong id="selected-price">$5 <small>USD</small></strong></div>
   <p class="price-disclaimer">El monto es tu presupuesto de referencia, no una tarifa fija por cualquier edición. El precio final se confirma por WhatsApp según duración, complejidad, material y revisiones.</p>
  </div>
  <aside class="pricing-aside"><img src="/assets/images/rank-v.webp" alt="" class="pricing-rank"><span class="section-tag">CUSTOM EDIT REQUEST</span><h3>Tu idea.<br><em>Tu presupuesto.</em></h3><p>Cuéntame qué quieres conseguir y te diré qué tipo de edición podemos realizar dentro de tu rango.</p><a class="btn btn-gold" href="#contacto">PERSONALIZAR MI PEDIDO ${icon.arrow}</a></aside>
 </div>
</section>

<section class="map-section">
 <div class="map-image"><img src="/assets/images/bermuda-map.webp" alt="Paisaje del mapa Bermuda de Free Fire"></div>
 <div class="map-copy"><span class="section-tag">BERMUDA / DROP ZONE</span><h2>QUE TU CLIP<br>NO PASE <em>DESAPERCIBIDO.</em></h2><p>Desde una jugada decisiva hasta un montaje completo: hacemos que el momento se sienta.</p></div>
</section>

<section class="process section" id="proceso">
 <div class="section-heading"><div><span class="section-tag">04 / HOW IT WORKS</span><h2>DEL CLIP<br><span>AL BOOYAH.</span></h2></div><p>Un proceso directo, claro y sin complicaciones.</p></div>
 <div class="steps"><article><b>01</b><h3>ELIGE</h3><p>Selecciona estilo y presupuesto.</p></article><article><b>02</b><h3>CUÉNTAME</h3><p>Envíame tu idea y tus clips o referencias.</p></article><article><b>03</b><h3>EDITAMOS</h3><p>Confirmamos alcance, tiempos y detalles.</p></article><article><b>04</b><h3>ENTREGA</h3><p>Recibes el video final según lo acordado.</p></article></div>
</section>

<section class="contact section" id="contacto">
 <div class="contact-bg"></div><div class="contact-head"><span class="section-tag">05 / START YOUR PROJECT</span><h2>READY TO<br><em>LEVEL UP?</em></h2><p>Completa los datos y WhatsApp abrirá tu mensaje listo para enviar.</p></div>
 <form class="quote-form" id="quote-form">
  <label>PLAYER NAME<input name="name" maxlength="60" placeholder="Tu nombre o nickname" required></label>
  <label>TIPO DE EDICIÓN<select name="style" required><option value="">Selecciona el modo</option><option>Highlights / Montage</option><option>Shorts / Reels</option><option>Humor / Memes</option><option>Edición personalizada</option></select></label>
  <fieldset class="form-budget"><legend>PRESUPUESTO ELEGIDO</legend><div id="form-price" class="form-price">$5 USD</div><input type="hidden" name="budget" value="$5 USD"><a href="#tarifas">CAMBIAR PRESUPUESTO ↗</a></fieldset>
  <label class="full">CUÉNTAME SOBRE TU VIDEO<textarea name="details" rows="4" maxlength="700" placeholder="Ej: quiero un montage de 40 segundos, con música intensa, efectos y sincronización..."></textarea></label>
  <button class="btn btn-gold submit-btn" type="submit">ENVIAR SOLICITUD POR WHATSAPP ${icon.whatsapp}</button>
  <p class="form-note">No se envía nada automáticamente: podrás revisar y enviar el mensaje desde WhatsApp.</p>
 </form>
 <div class="direct-contact"><span>CONTACTO DIRECTO</span><a href="https://wa.me/584121354734" target="_blank" rel="noopener">${icon.whatsapp} +58 412-1354734</a></div>
</section>
</main>
<footer class="footer"><a class="brand" href="#inicio"><span class="brand-mark">N</span><span>NITOR<small>FREE FIRE EDITOR</small></span></a><span>INDEPENDENT VIDEO EDITING PORTFOLIO</span><span>© <b id="year"></b> NITORTM</span><p>Free Fire es una marca de Garena. NITORTM es un servicio independiente y no está afiliado, patrocinado ni respaldado por Garena.</p></footer>
<a class="floating-wa" href="${waLink('¡Hola NITORTM! Quiero consultar una edición de Free Fire.')}" target="_blank" rel="noopener" aria-label="Abrir WhatsApp">${icon.whatsapp}</a>
<div class="video-modal" id="video-modal" aria-hidden="true"><button class="modal-close" aria-label="Cerrar">${icon.close}</button><div class="modal-content"><p id="modal-title"></p><div id="modal-frame"></div></div></div>
`;

const menuButton=document.querySelector('.menu-toggle'), nav=document.querySelector('.nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.innerHTML=open?icon.close:icon.menu;});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.innerHTML=icon.menu;}));

document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelector('.filter.active')?.classList.remove('active');btn.classList.add('active');
 document.querySelectorAll('.video-card').forEach(card=>card.hidden=btn.dataset.filter!=='todos'&&card.dataset.category!==btn.dataset.filter);
}));

let selectedPrice=5;
function setPrice(price){
 selectedPrice=Number(price);
 document.querySelectorAll('.price-option').forEach(btn=>{const active=Number(btn.dataset.price)===selectedPrice;btn.classList.toggle('selected',active);btn.setAttribute('aria-pressed',String(active));});
 document.querySelector('#selected-price').innerHTML=`$${selectedPrice} <small>USD</small>`;
 document.querySelector('#form-price').textContent=`$${selectedPrice} USD`;
 document.querySelector('[name="budget"]').value=`$${selectedPrice} USD`;
}
document.querySelectorAll('.price-option').forEach(btn=>btn.addEventListener('click',()=>setPrice(btn.dataset.price)));
document.querySelectorAll('[data-style]').forEach(link=>link.addEventListener('click',()=>{const select=document.querySelector('[name="style"]');select.value=link.dataset.style;}));

const modal=document.querySelector('#video-modal'), frame=document.querySelector('#modal-frame');
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');frame.innerHTML='';document.body.classList.remove('locked');}
document.querySelectorAll('.video-trigger').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelector('#modal-title').textContent=btn.dataset.title;
 frame.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(btn.dataset.video)}?autoplay=1&rel=0" title="${btn.dataset.title}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
 modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.classList.add('locked');
}));
document.querySelector('.modal-close').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target===modal)closeModal();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});

document.querySelector('#quote-form').addEventListener('submit',e=>{
 e.preventDefault();
 const data=new FormData(e.currentTarget);
 const name=String(data.get('name')||'').trim();
 const style=String(data.get('style')||'').trim();
 const budget=String(data.get('budget')||`$${selectedPrice} USD`).trim();
 const details=String(data.get('details')||'').trim()||'Quiero conversar sobre una edición y conocer qué podemos realizar con este presupuesto.';
 const message=[
  '¡Hola NITORTM! Quiero cotizar una edición de Free Fire.','',
  `*Jugador:* ${name}`,`*Tipo de edición:* ${style}`,`*Mi presupuesto:* ${budget}`,
  `*Detalles del video:* ${details}`,'','Quedo atento/a. ¡Gracias!'
 ].join('\n');
 window.open(waLink(message),'_blank','noopener,noreferrer');
});

document.querySelector('#year').textContent=new Date().getFullYear();
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.video-card,.mode-card,.steps article,.pricing-layout,.contact-head,.quote-form').forEach(el=>observer.observe(el));
