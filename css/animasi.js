/* Animasi: GSAP + ScrollTrigger. Hapus 2 tag <script> GSAP dan file ini jika ingin situs tanpa animasi. */
(function () {
  if (!window.gsap || !window.ScrollTrigger) return;                       // gagal muat: situs tetap tampil normal
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;      // hormati pengaturan "kurangi gerakan"
  gsap.registerPlugin(ScrollTrigger);

  const track = document.getElementById('track');
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function splitWords(el) {
    const text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    el.innerHTML = text.split(/\s+/).map(w => `<span class="w" aria-hidden="true"><span class="wi">${esc(w)}</span></span>`).join(' ');
    return el.querySelectorAll('.wi');
  }

  try {
    document.querySelectorAll('#track .slide').forEach(slide => {
      const title = slide.querySelector('h1, h2');
      const words = title ? splitWords(title) : [];
      let items = [...slide.querySelectorAll('.hero .portrait, .hero p, .hero .cta, .card, .tool, .xp, .certs figure, .cols > article, .contacts li, .plain')];
      items = items.filter(el => !items.some(o => o !== el && o.contains(el)));   // hindari animasi ganda (induk dan anak)

      const tl = gsap.timeline({ paused: true });
      if (words.length) tl.from(words, { yPercent: 110, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.09 });
      if (items.length) tl.from(items, { y: 28, opacity: 0, duration: 0.6, ease: 'power2.out', stagger: 0.08, clearProps: 'transform,opacity' }, words.length ? '-=0.35' : 0);

      ScrollTrigger.create({
        scroller: track, horizontal: true, trigger: slide,
        start: 'left 80%', once: true, onEnter: () => tl.play()
      });
    });
    window.addEventListener('load', () => ScrollTrigger.refresh());
  } catch (e) {
    console.warn('Animasi dinonaktifkan:', e);
    gsap.set('.wi, .portrait, .card, .tool, .xp, figure, p, li', { clearProps: 'all' });
  }
})();