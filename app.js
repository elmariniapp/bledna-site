const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Apparition au défilement
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));

// Halo qui suit le pointeur sur les cartes
document.querySelectorAll('.card').forEach(c => c.addEventListener('pointermove', e => {
  const r = c.getBoundingClientRect();
  c.style.setProperty('--x', e.clientX - r.left + 'px');
  c.style.setProperty('--y', e.clientY - r.top + 'px');
}));

// Inclinaison de l'emblème
const orbit = document.querySelector('.orbit');
if (orbit && !calm) addEventListener('pointermove', e => {
  const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
  orbit.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
});

// Poussière dorée
const cv = document.querySelector('.hero canvas');
if (cv && !calm) {
  const g = cv.getContext('2d');
  let w, h, dots = [];
  const size = () => {
    w = cv.width = cv.clientWidth; h = cv.height = cv.clientHeight;
    dots = Array.from({ length: Math.min(90, w / 14) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.8 + .4, v: Math.random() * .35 + .08, a: Math.random() }));
  };
  addEventListener('resize', size); size();
  (function frame() {
    g.clearRect(0, 0, w, h);
    for (const d of dots) {
      d.y -= d.v; d.a += .012;
      if (d.y < -4) { d.y = h + 4; d.x = Math.random() * w; }
      g.fillStyle = `rgba(233,185,73,${.25 + Math.sin(d.a) * .22})`;
      g.beginPath(); g.arc(d.x, d.y, d.r, 0, 7); g.fill();
    }
    requestAnimationFrame(frame);
  })();
}
