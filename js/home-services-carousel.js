(function () {
  const carousel = document.querySelector('.hero-services');
  if (!carousel) return;

  const scene = carousel.querySelector('.hero-services-scene');
  const ring = carousel.querySelector('.hero-services-ring');
  const cards = Array.from(carousel.querySelectorAll('.hero-service-card'));
  const dotsContainer = carousel.querySelector('[data-service-dots]');
  const previousButton = carousel.querySelector('[data-service-previous]');
  const nextButton = carousel.querySelector('[data-service-next]');
  const pauseButton = carousel.querySelector('[data-service-pause]');
  const status = carousel.querySelector('[data-service-status]');
  const heroCopy = document.querySelector('[data-service-hero-copy]');
  const heroFirst = document.querySelector('[data-service-hero-first]');
  const heroSecond = document.querySelector('[data-service-hero-second]');
  const heroDescription = document.querySelector('[data-service-hero-description]');

  if (!scene || !ring || cards.length < 2 || !dotsContainer || !previousButton || !nextButton || !pauseButton || !status ||
      !heroCopy || !heroFirst || !heroSecond || !heroDescription ||
      cards.some((card) => !card.dataset.heroFirst || !card.dataset.heroSecond || !card.querySelector('.hero-service-summary'))) {
    console.error('The featured services carousel is missing required elements.');
    return;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const angle = 360 / cards.length;
  const dots = [];
  let activeIndex = Math.max(0, cards.findIndex((card) => card.dataset.active === 'true'));
  let rotationTimer = null;
  let pausedByUser = reducedMotion;
  let hovered = false;
  let focused = false;

  function layoutCards() {
    const cardWidth = cards[0].getBoundingClientRect().width;
    const radius = Math.round(cardWidth / (2 * Math.tan(Math.PI / cards.length)) * 0.84);

    cards.forEach((card, index) => {
      card.style.transform = 'translate(-50%, -50%) rotateY(' + (index * angle) + 'deg) translateZ(' + radius + 'px)';
    });
    render(false);
  }

  function updateHeroCopy(index, animate) {
    const card = cards[index];
    heroFirst.textContent = card.dataset.heroFirst;
    heroSecond.textContent = card.dataset.heroSecond;
    heroDescription.textContent = card.querySelector('.hero-service-summary').textContent;

    if (animate) {
      heroCopy.classList.remove('hero-copy-updating');
      void heroCopy.offsetWidth;
      heroCopy.classList.add('hero-copy-updating');
    }
  }

  function render(announce) {
    ring.style.transform = 'rotateY(' + (-activeIndex * angle) + 'deg)';
    cards.forEach((card, index) => {
      const isActive = index === activeIndex;
      card.dataset.active = String(isActive);
      card.setAttribute('aria-hidden', String(!isActive));
      card.setAttribute('aria-label', (index + 1) + ' of ' + cards.length);
      const link = card.querySelector('a');
      if (link) link.tabIndex = isActive ? 0 : -1;
      dots[index].setAttribute('aria-current', String(isActive));
    });

    if (announce) {
      status.textContent = cards[activeIndex].querySelector('h2').textContent;
    }
  }

  function updateRotationTimer() {
    window.clearInterval(rotationTimer);
    rotationTimer = null;
    if (reducedMotion || pausedByUser || hovered || focused || document.hidden) return;
    rotationTimer = window.setInterval(() => show(activeIndex + 1, false), 5000);
  }

  function show(index, announce) {
    const nextIndex = ((index % cards.length) + cards.length) % cards.length;
    const changed = nextIndex !== activeIndex;
    activeIndex = nextIndex;
    render(announce);
    if (changed) updateHeroCopy(activeIndex, true);
    updateRotationTimer();
  }

  cards.forEach((card, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', 'Show service ' + (index + 1) + ': ' + card.querySelector('h2').textContent);
    dot.addEventListener('click', () => show(index, true));
    dotsContainer.appendChild(dot);
    dots.push(dot);
  });

  previousButton.addEventListener('click', () => show(activeIndex - 1, true));
  nextButton.addEventListener('click', () => show(activeIndex + 1, true));
  pauseButton.disabled = reducedMotion;
  pauseButton.textContent = reducedMotion ? 'Motion off' : 'Pause';
  pauseButton.setAttribute(
    'aria-label',
    reducedMotion ? 'Automatic rotation disabled for reduced motion preference' : 'Pause service carousel'
  );
  pauseButton.setAttribute('aria-pressed', String(pausedByUser));
  pauseButton.addEventListener('click', () => {
    pausedByUser = !pausedByUser;
    pauseButton.textContent = pausedByUser ? 'Play' : 'Pause';
    pauseButton.setAttribute('aria-label', pausedByUser ? 'Play service carousel' : 'Pause service carousel');
    pauseButton.setAttribute('aria-pressed', String(pausedByUser));
    updateRotationTimer();
  });

  carousel.addEventListener('mouseenter', () => {
    hovered = true;
    updateRotationTimer();
  });
  carousel.addEventListener('mouseleave', () => {
    hovered = false;
    updateRotationTimer();
  });
  carousel.addEventListener('focusin', () => {
    focused = true;
    updateRotationTimer();
  });
  carousel.addEventListener('focusout', (event) => {
    if (carousel.contains(event.relatedTarget)) return;
    focused = false;
    updateRotationTimer();
  });
  carousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      show(activeIndex - 1, true);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      show(activeIndex + 1, true);
    }
  });
  document.addEventListener('visibilitychange', updateRotationTimer);

  updateHeroCopy(activeIndex, false);
  layoutCards();
  carousel.dataset.initialized = 'true';
  if ('ResizeObserver' in window) {
    new ResizeObserver(layoutCards).observe(scene);
  } else {
    window.addEventListener('resize', layoutCards);
  }
  updateRotationTimer();
})();
