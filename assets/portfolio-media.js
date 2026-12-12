(() => {
  const canHover = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  if (!('IntersectionObserver' in window) || !document.createElement('video').canPlayType('video/mp4')) return;
  let current;
  function stop() {
    if (!current) return;
    const {video, button} = current;
    current = null;
    video.pause();
    video.remove();
    video.removeAttribute('src');
    video.load();
    button.setAttribute('aria-pressed', 'false');
    button.title = '播放 6 秒静音预览';
  }

  const visibility = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.target === current?.host && !entry.isIntersecting) stop();
    }
  });
  for (const img of document.querySelectorAll('img[data-game-clip]')) {
    const link = img.closest('a');
    const host = link?.closest('.ai-game-cover, .project-gallery-grid li');
    if (!host) continue;
    const title = host.closest('article')?.querySelector('h4')?.textContent ||
      host.querySelector('.project-gallery-label')?.firstChild?.textContent || img.alt;
    host.classList.add('clip-host');
    link.classList.add('clip-link');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'clip-toggle';
    button.textContent = '6 秒';
    button.title = '播放 6 秒静音预览';
    button.setAttribute('aria-label', title.trim() + ' · 6 秒静音预览');
    button.setAttribute('aria-pressed', 'false');
    host.append(button);
    visibility.observe(host);

    // Keep the original image link (including the lightbox) usable while playing.
    function play() {
      stop();
      const video = document.createElement('video');
      current = {host, video, button};
      button.setAttribute('aria-pressed', 'true');
      button.title = '停止预览';
      video.className = 'clip-video';
      video.muted = true;
      video.playsInline = true;
      video.loop = canHover.matches;
      video.setAttribute('aria-hidden','true');
      video.addEventListener('playing', () => video.classList.add('is-playing'), {once:true});
      const finish = () => { if (current?.video === video) stop(); };
      video.addEventListener('ended', finish);
      video.addEventListener('error', finish);
      video.src = img.dataset.gameClip;
      link.append(video);
      video.play().catch(finish);
    }
    let timer;
    host.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse' || !canHover.matches || navigator.connection?.saveData) return;
      timer = setTimeout(() => {
        if (link.matches(':hover') && !document.hidden && canHover.matches && !current) play();
      }, 420);
    });
    host.addEventListener('pointerleave', event => {
      clearTimeout(timer);
      if (event.pointerType === 'mouse' && current?.host === host) stop();
    });
    link.addEventListener('click', () => {
      clearTimeout(timer);
      if (current?.host === host) stop();
    });
    button.addEventListener('click', () => {
      clearTimeout(timer);
      if (current?.host === host) stop();
      else play();
    });
  }

  canHover.addEventListener('change', stop);
  addEventListener('pagehide', stop);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') stop(); });
})();
