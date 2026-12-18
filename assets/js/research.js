(function () {
  const grid = document.querySelector('.c-research__grid');
  if (!grid) return;

  let active = null;

  function reveal(card) {
    if (active === card) return;
    if (active) {
      active.classList.remove('is-revealed');
      active.querySelector('button').setAttribute('aria-pressed', 'false');
    }
    active = card;
    if (active) {
      active.classList.add('is-revealed');
      active.querySelector('button').setAttribute('aria-pressed', 'true');
    }
  }

  grid.querySelectorAll('.c-area').forEach(function (card) {
    const image = card.querySelector('.c-area__image');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'c-area__toggle';
    button.setAttribute('aria-label', 'Background image: ' + image.dataset.label);
    button.setAttribute('aria-pressed', 'false');
    button.innerHTML = '<i class="fa-solid fa-image" aria-hidden="true"></i>';
    card.appendChild(button);

    // Check the pointer itself so a touchscreen laptop can use either input.
    button.addEventListener('pointerenter', function (event) {
      if (event.pointerType === 'mouse') reveal(card);
    });
    button.addEventListener('pointerleave', function (event) {
      if (event.pointerType === 'mouse' && active === card) reveal(null);
    });
    button.addEventListener('click', function () {
      reveal(active === card ? null : card);
    });
    button.addEventListener('blur', function () {
      if (active === card) reveal(null);
    });
  });

  document.addEventListener('pointerdown', function (event) {
    if (active && !active.contains(event.target)) reveal(null);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') reveal(null);
  });
})();
