/* MOTION: shows a slide and animates the change from the one before.
   GSAP does the tweening; this file decides what moves, from where, and when. */

/* numbers the motion needs, per layout */
const layouts = {
  wide: { slides: wide, W: 1600, H: 900, wave: 680, end: 1400, mid: 450, last: 690, shift: 72, drop: 175 },
  tall: { slides: tall, W: 800, H: 1360, wave: 478, end: 2000, mid: 680, last: 1035, shift: 70, drop: 125 },
};
let layout = layouts.wide,
  slides = layout.slides;

/* ---------- motion ---------- */
const $ = (s) => document.querySelector(s),
  stage = $('#stage');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
gsap.defaults({ ease: 'power3.out' });
let cur = -1, // number of the slide on screen, counted from 0
  sec = null, // its <section>
  tl = null, // its entrance timeline
  live = null, // all its running animations, so they can be stopped together
  swap = null; // removes the slide that is still fading out

/* the four corners of a shape, and its place inside the slide */
const round = (c) =>
  [c.borderTopLeftRadius, c.borderTopRightRadius, c.borderBottomRightRadius, c.borderBottomLeftRadius].join(' ');
const place = (el, root) => {
  let x = 0,
    y = 0,
    e = el;
  while (e && e !== root) {
    x += e.offsetLeft;
    y += e.offsetTop;
    e = e.offsetParent;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
};

function wave(root) {
  // three-phase electricity: three waves, 120 degrees apart
  const paths = root.querySelectorAll('.waves path');
  const s = { amp: 250, y: layout.mid, len: 0, ph: 0, gap: 0, end: 1600 };
  s.draw = () =>
    paths.forEach((p, k) => {
      const i = k;
      let d = '';
      const from = -BLEED, // start past the left edge, for very wide screens
        to = from + (s.end - from) * s.len;
      for (let x = from; x <= to; x += 16) {
        let k = Math.max(0, Math.min(1, (s.end - x) / 320));
        k = k * k * (3 - 2 * k);
        d += (d ? 'L' : 'M') + x + ' ' + (s.y + (i - 1) * s.gap + Math.sin(x / 130 - s.ph - i * 2.0944) * s.amp * k).toFixed(1);
      }
      p.setAttribute('d', d);
    });
  return s;
}
const blink = (q) => {
  gsap.to(q('.eyes'), { scaleY: 0.1, transformOrigin: '50% 50%', duration: 0.09, yoyo: true, repeat: -1, repeatDelay: 2.4 });
  gsap.to(q('.blink'), { opacity: 0.25, duration: 0.4, stagger: { each: 0.25, repeat: -1, yoyo: true } });
};

/* extra motion that belongs to one slide; t = its timeline, q = find inside it */
const extra = {
  0(t, q, root, first) {
    const s = wave(root);
    Object.assign(s, { end: layout.end });
    if (first) {
      s.end = 1700;
      t.fromTo(s, { len: 0 }, { len: 1, duration: 1.5, ease: 'power2.inOut' }, 0)
        .to(s, { amp: 42, y: layout.wave, gap: 16, end: layout.end, duration: 1.1, ease: 'power3.inOut' }, 1.35)
        .from(q('.fld'), { ...(layout === layouts.tall ? { y: 900 } : { x: 700 }), duration: 1.1, ease: 'power3.inOut' }, 1.2)
        .from(q('[data-m=meter]'), { scale: 0, rotation: -50, duration: 1, ease: 'back.out(1.5)' }, 1.7)
        .from(q('.bar'), { scaleY: 0, transformOrigin: '50% 100%', duration: 0.6, stagger: 0.1, ease: 'back.out(2)' }, 1.9)
        .from(q('.ch'), { yPercent: 110, opacity: 0, rotation: 14, duration: 0.7, stagger: 0.055, ease: 'back.out(1.7)' }, 2.1)
        .from(q('[data-m=label]'), { y: -260, rotation: -4, opacity: 0, duration: 1, ease: 'power3.out' }, 2.7);
    } else {
      Object.assign(s, { amp: 42, y: layout.wave, gap: 16 });
      t.fromTo(s, { len: 0 }, { len: 1, duration: 1.1, ease: 'power2.inOut' }, 0.2);
    }
    const n = { v: 0 };
    t.to(
      n,
      { v: 428, duration: 1.4, onUpdate: () => (q('.lcd')[0].textContent = String(Math.round(n.v)).padStart(5, '0')) },
      first ? 2.2 : 0.3,
    );
    gsap.to(s, { ph: Math.PI * 2, duration: 4, ease: 'none', repeat: -1, onUpdate: s.draw });
    gsap.to(q('.led'), { opacity: 0.2, duration: 0.5, repeat: -1, yoyo: true });
    s.draw();
  },
  1(t, q) {
    const n = { v: 428 };
    gsap.to(n, {
      v: 499,
      duration: 60,
      ease: 'none',
      repeat: -1,
      onUpdate: () => (q('.lcd')[0].textContent = String(Math.floor(n.v)).padStart(5, '0')),
    });
    gsap.to(q('.led'), { opacity: 0.2, duration: 0.5, repeat: -1, yoyo: true });
  },
  3(t, q) {
    t.from(q('.gm'), { scale: 0, opacity: 0, duration: 0.5, ease: 'back.out(1.6)', stagger: { each: 0.02, from: 22 } }, 0.5);
    const n = { v: 1 },
      e = q('.cnt')[0];
    t.to(
      n,
      {
        v: 10000,
        duration: 1.6,
        ease: 'power2.inOut',
        onUpdate: () => (e.textContent = Math.round(n.v).toLocaleString('en-US')),
      },
      0.5,
    );
  },
  4(t, q) {
    blink(q);
  },
  5(t, q) {
    const j = q('.j2')[0],
      m = q('.msg b')[0];
    const bad = () => {
      j.textContent = 'Job 2: 0400 to 0900';
      m.textContent = 'Stop! Some are taken.';
      m.style.color = 'var(--r)';
    };
    const ok = () => {
      j.textContent = 'Job 2: 0501 to 1000';
      m.textContent = 'Good. No overlap.';
      m.style.color = 'var(--g)';
    };
    bad();
    gsap
      .timeline({ repeat: -1, delay: 2.4, repeatDelay: 2.4 })
      .to(j, { keyframes: { x: [0, -10, 10, -8, 8, 0] }, duration: 0.5 }, 0)
      .to(j, { x: layout.shift, duration: 0.8, ease: 'power3.inOut' }, 1.6)
      .to(j, { backgroundColor: '#a9bf94', duration: 0.3 }, 2.1)
      .call(ok, null, 2.1)
      .to(j, { x: 0, backgroundColor: '#e58b7b', duration: 0.5, ease: 'power3.inOut' }, 5)
      .call(bad, null, 5.1);
  },
  6(t, q) {
    blink(q);
  },
  7(t, q) {
    const lab = q('[data-m=label] .in')[0],
      ps = q('.ps')[0],
      li = q('.plight')[0],
      bars = q('.bar');
    gsap.set(q('.beam'), { opacity: 0 });
    gsap
      .timeline({ repeat: -1, delay: 2, repeatDelay: 1.4 })
      .to(lab, { y: layout.drop, duration: 0.5, ease: 'power2.in' }, 0)
      .set(lab, { opacity: 0 }, 0.5)
      .to(q('.beam'), { opacity: 1, duration: 0.1, repeat: 5, yoyo: true }, 0.9)
      .call(
        () => {
          ps.textContent = 'Printing';
        },
        null,
        1.6,
      )
      .set(lab, { opacity: 1 }, 1.6)
      .to(lab, { y: 0, duration: 1.1, ease: 'steps(11)' }, 1.7)
      .fromTo(li, { opacity: 1 }, { opacity: 0.2, duration: 0.14, repeat: 7, yoyo: true }, 1.6)
      .to(bars[0], { scale: 1.05, duration: 0.22, repeat: 1, yoyo: true }, 2.7)
      .call(
        () => {
          ps.textContent = 'Ready';
        },
        null,
        2.8,
      );
  },
  8(t, q) {
    q('.bx').forEach((e, i) => {
      t.from(e, { y: -120, opacity: 0, duration: 0.5, ease: 'bounce.out' }, 0.9 + i * 0.3).from(
        q('.rw')[i],
        { x: -40, opacity: 0, duration: 0.4 },
        1.15 + i * 0.3,
      );
    });
  },
  10(t, q) {
    t.from(q('.stamp'), { scale: 3, opacity: 0, rotation: 20, duration: 0.5, ease: 'power4.in' }, 2.2).to(
      q('[data-m=job]'),
      { keyframes: { y: [0, 7, -3, 0] }, duration: 0.3 },
      2.7,
    );
  },
  11(t, q) {
    blink(q);
    gsap.set(q('.new'), { opacity: 0, scale: 0.6, transformOrigin: '50% 50%' });
    gsap
      .timeline({ repeat: -1, delay: 2, repeatDelay: 2.6 })
      .to(q('.new'), { opacity: 1, scale: 1, duration: 0.45, stagger: 0.22, ease: 'back.out(1.8)' })
      .to(q('.new'), { opacity: 0, duration: 0.4 }, '+=2.6');
  },
  12(t, q) {
    blink(q);
  },
  13(t, q, root) {
    const s = wave(root);
    Object.assign(s, { amp: 46, y: layout.last, gap: 14, end: 2000 });
    t.fromTo(s, { len: 0 }, { len: 1, duration: 1.8, ease: 'power2.inOut' }, 0.1);
    gsap.set(q('.waves'), { opacity: 0.32 });
    gsap.to(s, { ph: Math.PI * 2, duration: 4, ease: 'none', repeat: -1, onUpdate: s.draw });
    s.draw();
  },
  14(t, q) {
    t.from(q('.cl'), { scaleX: 0, transformOrigin: '0 50%', duration: 0.35, stagger: 0.09, ease: 'power2.out' }, 1);
  },
};
/* how an element with data-a comes in; dir is 1 going forward, -1 going back */
const enter = {
  up: (dir) => [
    { x: 56 * dir, y: 22, opacity: 0 },
    { x: 0, y: 0, opacity: 1, duration: 0.65 },
  ],
  scale: () => [
    { scale: 0.3, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.7)' },
  ],
  wipe: () => [{ clipPath: 'inset(-5% 100% -5% 0%)' }, { clipPath: 'inset(-5% 0% -5% 0%)', duration: 0.7, ease: 'power3.inOut' }],
};

/* 1. Morph. An element with the same data-m on both slides starts where the old one was and moves to its new place.
      Returns the elements that had no partner on the old slide. */
function morphShared(t, old, root) {
  const was = {},
    fresh = [];
  if (old) old.querySelectorAll('[data-m]').forEach((e) => (was[e.dataset.m] = e));
  root.querySelectorAll('[data-m]').forEach((e) => {
    const key = e.dataset.m;
    // k0-k2 are the small logo bars on slides where p0-p2 are large shapes (see keep() in blocks.js)
    const o = was[key] || (/^k\d/.test(key) && was['p' + key[1]]);
    if (!o) return fresh.push(e);
    const a = place(o, old),
      b = place(e, root),
      move = { duration: 0.95, ease: 'power3.inOut' };
    if ('box' in e.dataset) {
      // a colour shape: change its size, corners and colour
      const p = getComputedStyle(o),
        c = getComputedStyle(e);
      t.fromTo(
        e,
        { left: a.x, top: a.y, width: a.w, height: a.h, borderRadius: round(p), backgroundColor: p.backgroundColor },
        { left: b.x, top: b.y, width: b.w, height: b.h, borderRadius: round(c), backgroundColor: c.backgroundColor, ...move },
        0,
      );
    } else {
      // a drawing or a word: move and scale it as a whole
      const size = (el) => parseFloat(getComputedStyle(el).fontSize);
      const scale = 'word' in e.dataset ? size(o) / size(e) : a.w / b.w;
      t.fromTo(
        e,
        { x: a.x + a.w / 2 - b.x - b.w / 2, y: a.y + a.h / 2 - b.y - b.h / 2, scale, rotation: +(o.dataset.r || 0) },
        { x: 0, y: 0, scale: 1, rotation: +(e.dataset.r || 0), ...move },
        0,
      );
    }
    o.style.visibility = 'hidden';
  });
  return fresh;
}

/* 2. Drawings and title words that are new on this slide. */
function bringNew(t, fresh) {
  const words = fresh.filter((e) => 'word' in e.dataset),
    things = fresh.filter((e) => !('word' in e.dataset));
  if (words.length) t.from(words, { y: 60, opacity: 0, duration: 0.55, stagger: 0.06 }, 0.3);
  if (things.length)
    t.from(things, { scale: 0.4, opacity: 0, rotation: '-=12', duration: 0.7, stagger: 0.1, ease: 'back.out(1.6)' }, 0.45);
}

/* 3. Everything else comes in one by one. */
function bringRest(t, root, when, dir) {
  root.querySelectorAll('[data-a]').forEach((e) => {
    const how = e.dataset.a;
    if (how === 'draw') {
      t.fromTo(
        e.querySelectorAll('path'),
        { strokeDasharray: 1, strokeDashoffset: 1, opacity: 0 },
        { strokeDashoffset: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.inOut' },
        when,
      );
    } else t.fromTo(e, ...enter[how](dir), when);
    when += 0.085;
  });
}

/* The old slide fades towards the side you came from, and is then removed. */
function leave(old, oldLive, dir, still) {
  const rest = [...old.children].filter((e) => !e.dataset.m && e.tagName !== 'H1');
  const fade = { opacity: 0, duration: 0.28, ease: 'power1.in' };
  gsap.to(rest, { ...fade, x: -60 * dir, overwrite: true });
  gsap.to(old.querySelectorAll('[data-m]'), fade);
  const drop = () => {
    clearTimeout(timer);
    if (oldLive) oldLive.kill();
    gsap.killTweensOf(old.querySelectorAll('*'));
    old.remove();
    swap = null;
  };
  const timer = setTimeout(drop, still ? 0 : 320);
  swap = drop;
}

/* For people who asked their device for less motion: the waves stand still. */
function stillWaves(root, n) {
  if (!root.querySelector('.waves')) return;
  const s = wave(root);
  Object.assign(s, { amp: 42, y: n ? layout.last : layout.wave, gap: 16, len: 1, end: n ? 2000 : layout.end });
  s.draw();
  if (n) root.querySelector('.waves').style.opacity = 0.32;
}

/* Show slide n. redraw = the layout changed, so build the same slide again without motion. */
function go(n, redraw) {
  n = Math.max(0, Math.min(slides.length - 1, n));
  if (n === cur && !redraw) return;

  // finish what is still moving, so quick key presses never pile up
  if (tl) {
    tl.progress(1);
    tl.kill();
  }
  if (swap) swap();
  if (redraw) {
    if (live) live.kill();
    gsap.killTweensOf(stage.querySelectorAll('*'));
    stage.textContent = '';
    sec = null;
  }

  const old = sec,
    oldLive = live,
    first = cur < 0,
    dir = n < cur ? -1 : 1,
    still = calm.matches,
    root = document.createElement('section');
  root.innerHTML = slides[n];
  root.setAttribute('aria-label', `Slide ${n + 1} of ${slides.length}`);
  stage.append(root);
  sec = root;
  cur = n;
  // keep the slide in the address, so a link can open it directly
  history.replaceState(null, '', n ? `#slide-${n + 1}` : location.pathname + location.search);

  root.querySelectorAll('[data-r]').forEach((e) => gsap.set(e, { rotation: +e.dataset.r }));
  const t = (tl = gsap.timeline());
  live = gsap.context(() => {
    const fresh = morphShared(t, old, root);
    if (!first) bringNew(t, fresh);
    bringRest(t, root, first ? (n === 0 ? 3 : 0.1) : 0.7, dir);
    if (still) stillWaves(root, n);
    else if (extra[n]) extra[n](t, (s) => [...root.querySelectorAll(s)], root, first);
  }, root);
  if (old) leave(old, oldLive, dir, still);
  if (still || redraw) t.progress(1);
}
