const gallery = document.querySelector('.catalog-style');

if (gallery) {
  const filters = gallery.querySelector('.style-filters');
  const options = gallery.querySelectorAll('.style-option');
  const status = gallery.querySelector('.style-status');
  const consultation = gallery.querySelector('.catalog-cta');
  const contact = new URL(consultation.href);

  function selectStyle() {
    const picked = filters.querySelector('input:checked').value;
    const active = [...options].find((card) => card.dataset.style === picked);
    if (!active) return;
    for (const card of options) card.hidden = card !== active;
    const style = active.dataset.label;
    status.textContent = `Inspiração selecionada: ${style}.`;
    contact.searchParams.set('text', `Olá! Gostei do estilo ${style.toLowerCase()} no site da Ótica Correntina. Quais armações nesse estilo posso experimentar na loja?`);
    consultation.href = contact.href;
  }

  filters.addEventListener('change', selectStyle);
  selectStyle();
  filters.hidden = false;

  const overlay = consultation.querySelector('.catalog-cta-overlay');
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  let press;

  consultation.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey
        || event.shiftKey || event.altKey || !motion.matches || !overlay.animate) return;

    event.preventDefault();
    if (press) return;
    const destination = consultation.href;
    press = overlay.animate(
      [{ transform: 'scale(.1)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }],
      { duration: 165, easing: 'ease-out', fill: 'forwards' }
    );
    press.onfinish = () => window.location.assign(destination);
  });

  window.addEventListener('pageshow', (event) => {
    if (!event.persisted || !press) return;
    press.onfinish = null;
    press.cancel();
    press = undefined;
  });
}
