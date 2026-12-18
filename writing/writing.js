// gavinrouse.com/writing — shared essay behavior.
// Theme toggle, reading progress, sticky-bar state, TOC highlight + mobile drawer.
(() => {
  const root = document.documentElement;
  const saved = localStorage.getItem('gr-theme');
  root.dataset.theme = saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  document.addEventListener('DOMContentLoaded', () => {
    const bar = document.querySelector('.bar');
    const progress = document.querySelector('.progress');
    const prose = document.querySelector('.prose');
    const toc = document.querySelector('.toc');

    document.querySelector('.theme-btn')?.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('gr-theme', root.dataset.theme);
    });

    const tocBtn = document.querySelector('.toc-btn');
    tocBtn?.addEventListener('click', e => { e.stopPropagation(); toc.classList.toggle('open'); });
    document.addEventListener('click', e => { if (!toc.contains(e.target)) toc.classList.remove('open'); });
    toc.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toc.classList.remove('open')));

    const onScroll = () => {
      bar.classList.toggle('scrolled', scrollY > 120);
      const r = prose.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      progress.style.transform = `scaleX(${p})`;
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const links = new Map([...toc.querySelectorAll('a')].map(a => [a.hash.slice(1), a]));
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          links.forEach(a => a.classList.remove('active'));
          links.get(e.target.id)?.classList.add('active');
        }
      });
    }, { rootMargin: '-15% 0px -75% 0px' });
    prose.querySelectorAll('section[id]').forEach(s => io.observe(s));
  });
})();
