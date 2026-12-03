(() => {
  const root = document.documentElement;
  const header = document.querySelector('.site-header');
  const navigation = header.querySelector('#navegacao');
  const toggle = header.querySelector('.menu-toggle');
  const pageContent = document.querySelectorAll('main, footer, .skip');
  const mobile = matchMedia('(width < 52rem)');
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  let menuOpen = false;

  function setMenu(open) {
    menuOpen = mobile.matches && open;
    toggle.setAttribute('aria-expanded', String(menuOpen));
    toggle.setAttribute('aria-label', menuOpen ? 'Fechar menu' : 'Abrir menu');
    navigation.hidden = mobile.matches && !menuOpen;
    root.classList.toggle('menu-open', menuOpen);
    for (const element of pageContent) element.inert = menuOpen;
  }

  function syncMenu() {
    toggle.hidden = !mobile.matches;
    setMenu(false);
  }

  toggle.addEventListener('click', () => {
    setMenu(!menuOpen);
    if (menuOpen) navigation.querySelector('a').focus();
  });

  header.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!menuOpen || !link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    setMenu(false);
    const destination = document.getElementById(link.hash.slice(1));
    if (destination) {
      destination.setAttribute('tabindex', '-1');
      destination.focus({ preventScroll: true });
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!menuOpen) return;
    if (event.key === 'Escape') {
      setMenu(false);
      toggle.focus();
    } else if (event.key === 'Tab') {
      const items = header.querySelectorAll('a[href], button:not([hidden])');
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  mobile.addEventListener('change', syncMenu);
  syncMenu();

  function syncHeader() {
    if (!root.classList.contains('intro-active')) header.classList.toggle('is-compact', scrollY > 72);
  }
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  document.querySelectorAll('img.slot-image[data-foto-pendente]').forEach((image) => {
    function showPhoto() {
      if (image.naturalWidth > 1) {
        image.removeAttribute('data-foto-pendente');
        image.removeAttribute('aria-hidden');
      }
    }
    if (image.complete) showPhoto();
    else image.addEventListener('load', showPhoto, { once: true });
  });

  if ('IntersectionObserver' in window && motion.matches) {
    root.classList.add('motion-ready');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.add('is-visible');
        observer.unobserve(target);
      });
    });
    document.querySelectorAll('[data-trace]').forEach((element) => observer.observe(element));
  }

  const band = document.querySelector('.service-band');
  const track = band.querySelector('.service-track');
  const sourceList = track.querySelector('.service-list');
  const serviceToggle = band.querySelector('.service-toggle');
  const duplicate = sourceList.cloneNode(true);
  duplicate.setAttribute('aria-hidden', 'true');

  function syncMarquee() {
    if (motion.matches) track.append(duplicate);
    else duplicate.remove();
    band.classList.toggle('service-animated', motion.matches);
    serviceToggle.hidden = !motion.matches;
  }

  serviceToggle.addEventListener('click', () => {
    const paused = band.classList.toggle('service-paused');
    serviceToggle.setAttribute('aria-label', paused ? 'Retomar faixa de produtos' : 'Pausar faixa de produtos');
  });
  motion.addEventListener('change', syncMarquee);
  syncMarquee();

  const opening = window.oticaOpening;
  if (!opening || !root.classList.contains('intro-active')) return;

  const logo = header.querySelector('.brand img');
  const elapsed = () => performance.now() - opening.startedAt;
  let movement;
  let revealTimer;
  const endTimer = setTimeout(finish, Math.max(0, 1200 - elapsed()));

  function finish() {
    root.classList.remove('intro-active', 'intro-playing', 'intro-reveal');
    clearTimeout(opening.releaseTimer);
    clearTimeout(revealTimer);
    clearTimeout(endTimer);
    movement?.cancel();
    window.removeEventListener('resize', finish);
    document.removeEventListener('pointerdown', finish);
    document.removeEventListener('focusin', finish);
    motion.removeEventListener('change', finish);
    syncHeader();
  }

  function start() {
    if (!root.classList.contains('intro-active')) return;
    const destination = logo.getBoundingClientRect();
    if (!motion.matches || !logo.naturalWidth || !destination.width || elapsed() > 420) {
      finish();
      return;
    }

    const ratio = destination.width / destination.height;
    const width = Math.min(innerWidth * .83, innerHeight * .6 * ratio, 580);
    const x = (innerWidth - width) / 2 - destination.left;
    const y = (innerHeight - width / ratio) / 2 - destination.top;
    movement = logo.animate(
      [{ transform: `translate(${x}px, ${y}px) scale(${width / destination.width})` }, { transform: 'none' }],
      { delay: Math.max(0, 290 - elapsed()), duration: 740, easing: 'cubic-bezier(.65, 0, .22, 1)', fill: 'both' }
    );
    root.classList.add('intro-playing');
    revealTimer = setTimeout(() => {
      root.classList.add('intro-reveal', 'opening-revealed');
    }, Math.max(0, 630 - elapsed()));
  }

  window.addEventListener('resize', finish);
  document.addEventListener('pointerdown', finish, { passive: true, once: true });
  document.addEventListener('focusin', finish, { once: true });
  motion.addEventListener('change', finish);
  if (logo.complete) start();
  else {
    logo.addEventListener('load', start, { once: true });
    logo.addEventListener('error', finish, { once: true });
  }
})();
