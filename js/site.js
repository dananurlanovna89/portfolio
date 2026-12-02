{
  // Back-to-top button
  const top = document.querySelector('.totop');
  if (top) {
    const onScroll = () => top.classList.toggle('show', window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Highlight the current section in the navigation
  const links = [...document.querySelectorAll('[data-spy] a[href^="#"]')];
  const targets = links.map(a => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
  if (targets.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        for (const a of links) a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id);
      }
    }, { rootMargin: '-35% 0px -60% 0px' });
    targets.forEach(t => spy.observe(t));
  }

  // Copy e-mail address
  const copy = document.getElementById('copy-mail');
  const note = document.getElementById('copy-note');
  if (copy && note) {
    copy.addEventListener('click', async () => {
      const addr = copy.dataset.mail;
      try {
        await navigator.clipboard.writeText(addr);
        note.textContent = 'Copied: ' + addr;
      } catch (err) {
        note.textContent = 'Copy is blocked here. Please select the address above.';
      }
    });
  }
}
