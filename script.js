{
  // スマホメニュー
  const btn = document.getElementById('menu-btn');
  const nav = document.getElementById('nav');
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  };
  btn.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // スクロールで出現
  const sections = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); revealObs.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    sections.forEach((s) => revealObs.observe(s));
  } else {
    sections.forEach((s) => s.classList.add('is-in'));
  }

  // いま見ているセクションのナビに印
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const navObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('section[id]').forEach((s) => navObs.observe(s));

  // 動画：押されたときだけプレーヤーを読み込む
  document.querySelectorAll('.video').forEach((v) => {
    v.addEventListener('click', () => {
      const id = v.dataset.id;
      const f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1';
      f.title = v.getAttribute('aria-label') || 'YouTube';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      const box = document.createElement('div');
      box.className = 'video';
      box.append(f);
      v.replaceWith(box);
    }, { once: true });
  });
}
