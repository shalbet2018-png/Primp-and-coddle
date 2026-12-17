// Primp & Coddle — shared site chrome & interactions
(function () {
  const PC = window.PC;
  const page = document.body.dataset.page;

  const ICON = {
    wa: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.5.7 4.8 1.9 6.8L3 29l6.8-2.1c1.9 1 4 1.6 6.2 1.6 7 0 12.7-5.6 12.7-12.6S23 3 16 3zm0 23.1c-2 0-3.9-.6-5.5-1.6l-.4-.2-4 1.2 1.3-3.9-.3-.4a10.4 10.4 0 0 1-1.7-5.7C5.4 9.8 10.2 5.1 16 5.1s10.6 4.7 10.6 10.5S21.8 26.1 16 26.1zm5.8-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.3 5.2 4.6 2.6 1 3.1.8 3.7.8.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>',
    call: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>'
  };
  window.PC_ICON = ICON;

  window.waLink = function (msg, number) {
    return 'https://wa.me/' + (number || PC.whatsapp) + '?text=' + encodeURIComponent(msg || "Hello Primp & Coddle! I'd like to book an appointment.");
  };

  const links = [
    ['index.html', 'Home', 'home'],
    ['services.html', 'Menu & Prices', 'services'],
    ['experience.html', 'The Experience', 'experience'],
    ['about.html', 'Our Story', 'about'],
    ['reviews.html', 'Reviews', 'reviews'],
    ['contact.html', 'Book & Visit', 'contact'],
    ['bloom.html', 'Bloom', 'bloom']
  ];

  // ---------- Loader ----------
  const loader = document.createElement('div');
  loader.className = 'loader';
  loader.innerHTML = '<svg class="crown" viewBox="0 0 64 64"><path d="M8 46 L12 20 L24 32 L32 12 L40 32 L52 20 L56 46 Z M8 52 H56"/></svg>';
  document.body.prepend(loader);
  window.addEventListener('load', () => setTimeout(() => loader.classList.add('done'), 350));
  setTimeout(() => loader.classList.add('done'), 3000);

  // ---------- Background layers ----------
  ['bg-veil', 'grain', 'cursor-glow'].forEach((c) => {
    const d = document.createElement('div'); d.className = c; document.body.appendChild(d);
  });

  // ---------- Header ----------
  const header = document.createElement('header');
  header.className = 'topbar';
  header.innerHTML = `
    <div class="container nav">
      <a href="index.html" class="brand" aria-label="Primp & Coddle home">
        <img src="assets/logo.jpg" alt="Primp & Coddle Beauty Bar logo">
      </a>
      <ul class="nav-links" id="navLinks">
        ${links.map(([h, t, k]) => `<li><a href="${h}" class="${k === page ? 'active' : ''}">${t}</a></li>`).join('')}
      </ul>
      <div class="nav-cta">
        <a class="btn btn-gold btn-sm" href="contact.html">Book Now</a>
        <button class="burger" id="burger" aria-label="Open menu"><span></span><span></span><span></span></button>
      </div>
    </div>`;
  document.body.prepend(header);
  const burger = header.querySelector('#burger');
  const navLinks = header.querySelector('#navLinks');
  const setMenu = (open) => {
    burger.classList.toggle('open', open); navLinks.classList.toggle('open', open);
    document.documentElement.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  burger.setAttribute('aria-expanded', 'false');
  burger.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
  navLinks.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  // Turning the phone or widening the window closes the menu instead of leaving it half-open
  window.addEventListener('orientationchange', () => setMenu(false));
  window.addEventListener('resize', () => { if (window.innerWidth > 1100) setMenu(false); });
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 30);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // ---------- Footer ----------
  const footer = document.createElement('footer');
  footer.innerHTML = `
    <div class="container">
      <div class="foot-grid">
        <div>
          <img class="foot-logo" src="assets/logo.jpg" alt="Primp & Coddle Beauty Bar">
          <p class="tagline">${PC.tagline}</p>
        </div>
        <div>
          <h5>Explore</h5>
          <ul>${links.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul>
        </div>
        <div>
          <h5>Treatments</h5>
          <ul>
            <li><a href="services.html#facials">Facials</a></li>
            <li><a href="services.html#massage">Massage</a></li>
            <li><a href="services.html#nails">Nails</a></li>
            <li><a href="services.html#lashes">Lashes</a></li>
            <li><a href="services.html#laser-hair">Laser</a></li>
          </ul>
        </div>
        <div>
          <h5>Visit Us</h5>
          <ul>
            <li>${PC.address}</li>
            <li>${PC.addressLine2}</li>
            <li><a href="tel:+254723065510">+254 723 065 510</a></li>
            <li><a href="${window.waLink()}" target="_blank" rel="noopener">Chat on WhatsApp</a></li>
            <li><a href="mailto:${PC.email}">${PC.email}</a></li>
            <li><a href="${PC.instagram}" target="_blank" rel="noopener">Instagram @primpandcoddle</a></li>
            <li><a href="${PC.facebook}" target="_blank" rel="noopener">Facebook · Primp &amp; Coddle</a></li>
            <li>${PC.hours}<br>${PC.hoursNote}</li>
          </ul>
        </div>
      </div>
      <div class="legal">
        <span>© ${new Date().getFullYear()} Primp &amp; Coddle Beauty Bar. All rights reserved.</span>
        <span>Westlands · Nairobi</span>
        <span class="built-by">Built by <a href="https://www.instagram.com/covntcash/" target="_blank" rel="noopener">covntcash</a></span>
      </div>
    </div>`;
  document.body.appendChild(footer);

  // ---------- Floating WhatsApp + Call tags ----------
  const tags = document.createElement('div');
  tags.className = 'float-tags';
  tags.innerHTML = `
    <a class="ftag ftag-call" href="tel:${PC.floatPhoneIntl}" aria-label="Call Primp & Coddle">
      <span class="ic">${ICON.call}</span><span class="lbl">Call Us</span>
    </a>
    <a class="ftag ftag-wa" href="${window.waLink(null, PC.floatWhatsapp)}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
      <span class="ic">${ICON.wa}</span><span class="lbl">WhatsApp</span>
    </a>`;
  document.body.appendChild(tags);

  // ---------- Reveal on scroll ----------
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  window.observeReveal = (root) => (root || document).querySelectorAll('.reveal:not(.in)').forEach((el) => io.observe(el));
  window.observeReveal();
  // Safety net: anything already on screen is revealed even if the observer is throttled
  setTimeout(() => document.querySelectorAll('.reveal:not(.in)').forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in');
  }), 900);

  // ---------- Card glow + tilt ----------
  const fine = window.matchMedia('(hover: hover)').matches;
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest && e.target.closest('.card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    card.style.setProperty('--mx', x + 'px');
    card.style.setProperty('--my', y + 'px');
    if (fine && card.dataset.tilt !== undefined) {
      const rx = ((y / r.height) - 0.5) * -8, ry = ((x / r.width) - 0.5) * 8;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    }
  });
  document.addEventListener('pointerout', (e) => {
    const card = e.target.closest && e.target.closest('.card[data-tilt]');
    if (card && !card.contains(e.relatedTarget)) card.style.transform = '';
  });

  // ---------- Cursor glow ----------
  const glow = document.querySelector('.cursor-glow');
  window.addEventListener('pointermove', (e) => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; }, { passive: true });
})();
