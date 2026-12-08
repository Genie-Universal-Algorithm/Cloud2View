(() => {
  'use strict';

  // Native video controls remain available, including when JavaScript is off.
  for (const viewer of document.querySelectorAll('[data-results]')) {
    const group = viewer.dataset.results;
    const data = window.Cloud2ViewResults?.[group];
    if (!data) continue;

    const video = viewer.querySelector('video');
    const method = viewer.querySelector('[data-method]');
    const buttons = [...viewer.querySelectorAll('[data-scene]')];
    const leftLabel = viewer.querySelector('[data-left-label]');
    const direct = viewer.querySelector('[data-video-link]');
    const error = viewer.querySelector('.video-error');
    const fallback = video.querySelector('a');
    let scene = 0;
    let revision = 0;
    let pendingMetadata = null;

    function switchVideo(nextScene, resetTime) {
      const wasPlaying = !video.paused && !video.ended;
      const time = resetTime ? 0 : video.currentTime;
      const selected = method?.value || data.default;
      const row = data.scenes[nextScene];
      const name = group === 'rooms' ? row.file : `${group}-${nextScene + 1}-${selected}`;
      const stem = `assets/results/${name}`;
      const token = ++revision;
      scene = nextScene;
      video.pause();
      if (pendingMetadata) video.removeEventListener('loadedmetadata', pendingMetadata);
      error.hidden = true;
      error.textContent = '';
      for (const button of buttons) {
        button.setAttribute('aria-pressed', String(Number(button.dataset.scene) === scene));
      }
      leftLabel.textContent = data.methods[selected];
      video.setAttribute('aria-label', `${row.label || row.name}: ${data.methods[selected]} and Cloud2View`);
      video.poster = `${stem}.webp`;
      video.preload = 'metadata';
      video.querySelector('source').src = `${stem}.mp4`;
      direct.href = `${stem}.mp4`;
      fallback.href = `${stem}.mp4`;
      pendingMetadata = () => {
        if (revision !== token) return;
        if (time > 0 && Number.isFinite(video.duration)) {
          video.currentTime = Math.min(time, Math.max(0, video.duration - 1 / data.fps));
        }
        if (wasPlaying) video.play().catch(() => {});
        pendingMetadata = null;
      };
      video.addEventListener('loadedmetadata', pendingMetadata, { once: true });
      video.load();
    }

    for (const button of buttons) {
      button.addEventListener('click', () => {
        const next = Number(button.dataset.scene);
        if (next !== scene) switchVideo(next, true);
      });
    }
    method?.addEventListener('change', () => switchVideo(scene, false));
    const reportError = () => {
      error.textContent = 'This video could not be loaded. Try the “Open video” link.';
      error.hidden = false;
    };
    video.addEventListener('error', reportError);
    video.querySelector('source').addEventListener('error', reportError);
    viewer.querySelector('.result-toolbar').hidden = false;
  }

  // Keep attention on the selected result and avoid simultaneous downloads.
  document.addEventListener('play', (event) => {
    if (!(event.target instanceof HTMLVideoElement)) return;
    for (const other of document.querySelectorAll('video')) {
      if (other !== event.target) other.pause();
    }
  }, true);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) document.querySelectorAll('video').forEach(video => video.pause());
  });
})();
