for (const comparison of document.querySelectorAll('.comparison')) {
  const stage = comparison.querySelector('.comparison-stage');
  const position = comparison.querySelector('input[type="range"]');
  const reference = comparison.querySelector('input[type="checkbox"]');
  const before = comparison.querySelector('.comparison-before');
  const leftLabel = comparison.querySelector('.comparison-left-label');
  const rawImage = before.getAttribute('src');
  const rawDescription = before.alt;

  function updatePosition() {
    const split = Number(position.value);
    stage.style.setProperty('--split', split + '%');
    position.setAttribute('aria-valuetext', split + '% ' + leftLabel.textContent + ', ' + (100 - split) + '% Cloud2View');
  }

  function moveDivider(event) {
    const { left, width } = stage.getBoundingClientRect();
    position.value = Math.round(100 * (event.clientX - left) / width);
    updatePosition();
  }

  position.addEventListener('input', updatePosition);
  reference.addEventListener('change', () => {
    before.src = reference.checked ? before.dataset.reference : rawImage;
    before.alt = reference.checked
      ? rawDescription.replace('Raw point cloud rendering', 'Captured ground-truth view')
      : rawDescription;
    leftLabel.textContent = reference.checked ? 'Ground truth' : 'Raw rendering';
    updatePosition();
  });

  stage.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    stage.setPointerCapture(event.pointerId);
    moveDivider(event);
  });
  stage.addEventListener('pointermove', (event) => {
    if (stage.hasPointerCapture(event.pointerId)) moveDivider(event);
  });

  updatePosition();
  comparison.dataset.interactive = '';
  comparison.querySelector('.comparison-controls').hidden = false;
}
