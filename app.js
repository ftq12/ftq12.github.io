const $ = id => document.getElementById(id);
const D = JSON.parse($('data').textContent);
const V = D.videos, T = D.js, TOTAL = V.length * D.sec;

/* ---------- timeline and monitor ---------- */
const monitor = $('monitor'), frames = [...monitor.querySelectorAll('img')], clips = [...document.querySelectorAll('.clip')];
const scrub = $('scrub'), head = $('head'), tc = $('tc'), toggle = $('toggle');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let time = 0, shown = 0, playing = false, visible = true, last = 0, raf = 0;
const two = n => String(n).padStart(2, '0');

function draw() {
  const i = Math.min(V.length - 1, Math.floor(time / D.sec));
  if (i !== shown) {
    shown = i;
    const v = V[i];
    frames.forEach((f, k) => f.toggleAttribute('data-on', k === i));
    monitor.href = v.href; monitor.dataset.i = i;
    monitor.setAttribute('aria-label', `${D.watch}: ${v.t}`);
    $('nowTitle').textContent = v.t;
    $('nowBy').firstElementChild.textContent = v.by;
  }
  clips.forEach(c => c.toggleAttribute('data-on', +c.dataset.i === i));
  // slow punch-in while the clip plays, then a hard cut
  if (!calm.matches && !frames[i].classList.contains('tall')) frames[i].style.transform = `scale(${1 + .06 * (time / D.sec - i)})`;
  head.style.left = `${time / TOTAL * 100}%`;
  scrub.value = time;
  scrub.setAttribute('aria-valuetext', V[i].t);
  const f = Math.floor(time * 25);
  tc.textContent = `00:00:${two(Math.floor(f / 25))}:${two(f % 25)}`;
}
function tick(now) {
  raf = 0;
  if (!playing || !visible || document.hidden) return;
  // the first frame can be stamped slightly before run() was called, so never step backwards
  time = (time + Math.max(0, Math.min(.1, (now - last) / 1000))) % TOTAL;
  last = now; draw(); raf = requestAnimationFrame(tick);
}
function run() { if (!raf && playing) { last = performance.now(); raf = requestAnimationFrame(tick); } }
function setPlaying(on) {
  playing = on;
  toggle.classList.toggle('playing', on);
  toggle.setAttribute('aria-label', on ? T.pause : T.play);
  run();
}
toggle.addEventListener('click', () => setPlaying(!playing));
scrub.addEventListener('input', () => { setPlaying(false); time = Math.min(TOTAL - .04, +scrub.value); draw(); });
clips.forEach(c => c.addEventListener('click', () => { time = +c.dataset.i * D.sec; draw(); }));
document.addEventListener('visibilitychange', run);
new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }).observe(document.querySelector('.hero'));
draw();
setPlaying(!calm.matches);

/* ---------- video player ---------- */
const player = $('player');
let resume = false;
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-i]');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const v = V[+a.dataset.i];
  if (!v.yt || !player.showModal) return; // Instagram opens in a new tab
  e.preventDefault();
  resume = playing; setPlaying(false);
  $('pTitle').textContent = v.t;
  $('pLink').href = v.href;
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${v.yt}?autoplay=1&rel=0&hl=${D.lang}`;
  f.title = v.t; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  $('pFrame').replaceChildren(f);
  player.showModal();
});
$('pClose').addEventListener('click', () => player.close());
player.addEventListener('click', e => { if (e.target === player) player.close(); });
player.addEventListener('close', () => { $('pFrame').replaceChildren(); if (resume) setPlaying(true); });

/* ---------- project form ---------- */
const form = $('req'), send = $('send'), result = $('result');
const err = (id, text, ...fields) => { $(id).textContent = text; fields.forEach(f => f.setAttribute('aria-invalid', !!text)); return !!text; };
form.addEventListener('input', () => { result.replaceChildren(); });
form.addEventListener('submit', async e => {
  e.preventDefault();
  const type = form.elements.type.value, email = $('fEmail').value.trim(), len = $('fLen').value.trim(), bud = $('fBud').value.trim(), more = $('fMsg').value.trim();
  const badType = err('eType', type ? '' : T.eType);
  const badMail = err('eEmail', /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? '' : T.eEmail, $('fEmail'));
  const badLen = err('eLen', len && bud ? '' : T.eLen);
  $('fLen').setAttribute('aria-invalid', !len); $('fBud').setAttribute('aria-invalid', !bud);
  if (badType || badMail || badLen) { (badType ? form.querySelector('[name=type]') : badMail ? $('fEmail') : len ? $('fBud') : $('fLen')).focus(); return; }

  const money = T.money.replace('%', () => bud), subject = `${T.subject} - ${type}`;
  // the same message by WhatsApp, Gmail or copy
  const otherWays = text => {
    const L = T.labels, q = encodeURIComponent;
    const body = [email, type, len, money, more].map((x, i) => x && `${L[i]}: ${x}`).filter(Boolean).join('\n');
    const link = (label, href) => { const a = document.createElement('a'); a.className = 'btn'; a.textContent = label; a.href = href; a.target = '_blank'; a.rel = 'noopener'; return a; };
    const copy = document.createElement('button'); copy.type = 'button'; copy.className = 'btn'; copy.textContent = T.copy;
    copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText(body); copy.textContent = T.copied; } catch { /* clipboard not allowed */ } });
    const row = document.createElement('div'); row.className = 'alts';
    row.append(
      link(T.wa, `https://wa.me/${D.phone}?text=${q(subject + '\n\n' + body)}`),
      link(T.gmail, `https://mail.google.com/mail/?view=cm&fs=1&to=${D.email}&su=${q(subject)}&body=${q(body)}`), copy);
    const p = document.createElement('p'); p.textContent = text;
    result.replaceChildren(p, row);
    result.scrollIntoView({ block: 'nearest' });
  };
  if (!D.key) { otherWays(T.ready); return; }

  result.replaceChildren();
  send.disabled = true; send.textContent = T.sending;
  const stop = new AbortController(), limit = setTimeout(() => stop.abort(), 12000);
  let ok = false;
  try {
    const r = await fetch('https://api.web3forms.com/submit', {
      method: 'POST', signal: stop.signal, headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: D.key, subject, email, type, length: len, budget: money, details: more || '-' }),
    });
    ok = r.ok && (await r.json()).success === true;
  } catch { /* offline, blocked or too slow: other ways are shown below */ }
  clearTimeout(limit);
  send.disabled = false; send.textContent = T.send;
  if (!ok) { otherWays(T.failed); return; }
  form.reset();
  const p = document.createElement('p'); p.textContent = T.sent; result.replaceChildren(p);
});
