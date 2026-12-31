/* CONTROLS: screen size, keyboard, mouse, touch, fullscreen and the start. */

/* Every slide is drawn at a fixed size and then scaled to the screen. Upright phones get the tall layout. */
const view = $('#view');
const fit = () => {
  const w = view.clientWidth,
    h = view.clientHeight;
  if (!w || !h) return;
  const next = w / h < 0.8 ? layouts.tall : layouts.wide,
    changed = next !== layout;
  layout = next;
  slides = next.slides;
  stage.style.width = next.W + 'px';
  stage.style.height = next.H + 'px';
  stage.style.transform = `scale(${Math.min(w / next.W, h / next.H)}) translate(-50%,-50%)`;
  if (changed && cur >= 0) go(cur, true);
};

/* Fullscreen. The button hides where the browser does not allow it, such as on an iPhone. */
const fullButton = $('#full');
const full = () => {
  if (document.fullscreenElement) return document.exitFullscreen();
  const asked = document.documentElement.requestFullscreen?.();
  if (asked) asked.catch(() => (fullButton.hidden = true));
  else fullButton.hidden = true;
};
if (!document.documentElement.requestFullscreen) fullButton.hidden = true;
fullButton.onclick = () => {
  fullButton.blur();
  full();
};

/* The button and the mouse pointer fade away when nothing moves for a while. */
let idle;
const wake = () => {
  const c = document.documentElement.classList;
  c.remove('idle');
  clearTimeout(idle);
  idle = setTimeout(() => c.add('idle'), 2500);
};
addEventListener('pointermove', wake);
addEventListener('pointerdown', wake);

/* Keyboard */
addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (overview.open) return overviewKey(e);
  const onControl = /^(BUTTON|A)$/.test(e.target.tagName);
  if (e.key === 'ArrowRight' || e.key === 'PageDown') go(cur + 1);
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(cur - 1);
  else if (e.key === ' ' && !onControl) go(cur + 1);
  else if (e.key === 'Home') go(0);
  else if (e.key === 'End') go(slides.length - 1);
  else if (e.key === 'f' || e.key === 'F') full();
  else if (e.key === 'o' || e.key === 'O') openOverview();
  else return;
  e.preventDefault();
});

/* Swipe, or click: the left side of the screen goes back. While a finger moves, the slide follows it a little. */
let startX = null;
const drag = (x) => (stage.style.translate = x ? `${x}px` : '');
view.addEventListener('pointerdown', (e) => {
  startX = e.isPrimary && !e.target.closest('a') ? e.clientX : null;
});
view.addEventListener('pointermove', (e) => {
  if (startX !== null && e.pointerType === 'touch') drag((e.clientX - startX) * 0.18);
});
view.addEventListener('pointercancel', () => {
  startX = null;
  drag(0);
});
view.addEventListener('pointerup', (e) => {
  if (startX === null) return;
  const moved = e.clientX - startX;
  startX = null;
  drag(0);
  if (Math.abs(moved) > 50) go(cur + (moved < 0 ? 1 : -1));
  else if (Math.abs(moved) < 10 && e.button === 0) go(cur + (e.clientX < innerWidth * 0.3 ? -1 : 1));
});

/* Depth: with a mouse, the drawings shift slightly with the pointer (see .in in style.css). */
addEventListener('pointermove', (e) => {
  if (calm.matches || e.pointerType !== 'mouse') return;
  const x = (e.clientX / innerWidth) * 2 - 1,
    y = (e.clientY / innerHeight) * 2 - 1;
  gsap.to(stage, { '--mx': x.toFixed(3), '--my': y.toFixed(3), duration: 0.9, overwrite: 'auto' });
});

/* Start, once the two fonts are here, so no word jumps. Never wait longer than 2 seconds. */
const slideInAddress = () => (parseInt(location.hash.replace('#slide-', ''), 10) || 1) - 1;
const fonts = Promise.all(['400 40px "Young Serif"', '400 40px "Instrument Sans"'].map((f) => document.fonts.load(f)));
Promise.race([fonts.catch(() => {}), new Promise((done) => setTimeout(done, 2000))]).then(() => {
  fit();
  new ResizeObserver(fit).observe(view);
  go(slideInAddress());
  addEventListener('hashchange', () => go(slideInAddress()));
  wake();
});
