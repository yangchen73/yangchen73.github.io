// The page and links work without JavaScript. This updates the nav and back-to-top visibility.
const navLinks = [...document.querySelectorAll('nav a[href^="#"]')];
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
if ('IntersectionObserver' in window) {
  const update = () => {
    let current = sections[0];
    for (const section of sections) if (section.getBoundingClientRect().top <= 160) current = section;
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections.at(-1);
    for (const link of navLinks) {
      if (link.hash === `#${current?.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(() => { update(); ticking = false; }); ticking = true; }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
}

const backTop = document.querySelector('.back-top');
if (backTop) {
  const updateBackTop = () => backTop.classList.toggle('is-hidden', window.scrollY <= 240);
  window.addEventListener('scroll', updateBackTop, { passive: true });
  updateBackTop();
}

const loopVideos = [...document.querySelectorAll('video[data-autoplay="true"]')];
if (loopVideos.length) {
  const isVisible = el => {
    const r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < (window.innerHeight || document.documentElement.clientHeight);
  };
  const tryPlay = video => {
    if (video.dataset.userPaused === 'true') return;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;
    const p = video.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  };
  for (const video of loopVideos) {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;
    video.style.cursor = 'pointer';
    video.addEventListener('click', () => {
      if (video.paused) { delete video.dataset.userPaused; tryPlay(video); }
      else { video.dataset.userPaused = 'true'; video.pause(); }
    });
    video.addEventListener('canplay', () => { if (isVisible(video)) tryPlay(video); });
    if (isVisible(video)) tryPlay(video);
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const video = entry.target;
        if (entry.isIntersecting) tryPlay(video);
        else if (!video.paused) video.pause();
      }
    }, { threshold: 0.05 });
    for (const video of loopVideos) observer.observe(video);
  }
}
