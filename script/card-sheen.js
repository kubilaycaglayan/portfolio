(() => {
  const cards = [...document.querySelectorAll('.project-grid .project-card')].slice(0, 3);
  if (cards.length === 0) return;

  const sweepDurationMs = 1250;
  const releaseFadeMs = 450;

  function playOnce(card) {
    const sheen = document.createElement('span');
    sheen.className = 'project-card-sheen';
    sheen.setAttribute('aria-hidden', 'true');

    card.classList.add('has-sheen-layer');
    card.prepend(sheen);
    void card.offsetWidth;
    card.classList.add('is-shimmering');

    const release = () => {
      card.classList.remove('is-shimmering', 'is-shimmering-css');
      sheen.remove();
      setTimeout(() => {
        card.classList.remove('has-sheen-layer');
      }, releaseFadeMs);
    };

    if (typeof sheen.animate === 'function') {
      const animation = sheen.animate(
        [
          { opacity: 0, transform: 'translate3d(-125%, 0, 0) skewX(-22deg)', offset: 0 },
          { opacity: 1, offset: 0.08 },
          { opacity: 1, offset: 0.90 },
          { opacity: 0, transform: 'translate3d(265%, 0, 0) skewX(-22deg)', offset: 1 },
        ],
        {
          duration: sweepDurationMs,
          easing: 'cubic-bezier(0.28, 0.05, 0.22, 1)',
          fill: 'none',
        },
      );
      animation.onfinish = release;
      animation.oncancel = release;
      return;
    }

    card.classList.add('is-shimmering-css');
    setTimeout(release, sweepDurationMs + 50);
  }

  cards.forEach((card) => {
    card.addEventListener('mouseenter', () => playOnce(card), { once: true });
  });
})();
