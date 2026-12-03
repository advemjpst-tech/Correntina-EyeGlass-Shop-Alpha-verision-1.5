(() => {
  document.addEventListener('load', ({ target }) => {
    if (target.id === 'web-fonts') target.media = 'all';
  }, true);

  if (!document.querySelector('link[data-intro-logo]') ||
      !matchMedia('(prefers-reduced-motion: no-preference)').matches ||
      !('animate' in Element.prototype)) return;

  const root = document.documentElement;
  root.classList.add('intro-active');
  window.oticaOpening = {
    startedAt: performance.now(),
    releaseTimer: setTimeout(() => {
      root.classList.remove('intro-active', 'intro-playing', 'intro-reveal');
    }, 1300)
  };
})();
