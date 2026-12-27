// Запасной вариант, если сервер недоступен: форма открывает готовое письмо на этот адрес.
const CONTACT_EMAIL = 'event@gatherflow.com';

const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const motion = matchMedia('(prefers-reduced-motion: no-preference)').matches;
let show; // наблюдатель, который показывает блоки при прокрутке

// Мобильное меню
const menu = document.querySelector('.menu');
document.querySelector('.burger').addEventListener('click', () => menu.showModal());
menu.addEventListener('click', (e) => { if (e.target === menu || e.target.closest('.menu-close')) menu.close(); });
matchMedia('(min-width: 640px)').addEventListener('change', () => menu.close());

// Лишние карточки гаснут, остальные плавно переезжают на новые места
let lastRun = 0;
async function regroup(box, cards, fits) {
  const apply = () => { for (const c of cards) c.hidden = !fits(c); };
  if (!motion) return apply();
  const run = ++lastRun;
  const id = 'filter';
  const movers = $$('[data-cat], .day-t', box);
  for (const m of movers) { show.unobserve(m); m.style.opacity = ''; }

  const leaving = cards.filter((c) => !c.hidden && !fits(c));
  await Promise.all(leaving.map((c) => c.animate({ opacity: 0 }, { id, duration: 160, fill: 'forwards' }).finished.catch(() => {})));
  if (run !== lastRun) return; // за это время нажали другой фильтр

  const place = (el) => {
    const a = el.getBoundingClientRect(), b = box.getBoundingClientRect();
    return { x: a.left - b.left, y: a.top - b.top, opacity: getComputedStyle(el).opacity };
  };
  const before = movers.map((m) => (m.hidden ? null : place(m)));
  const height = box.offsetHeight;
  for (const el of [box, ...movers]) for (const a of el.getAnimations()) if (a.id === id) a.cancel();
  apply();
  const after = movers.map((m) => (m.hidden ? null : place(m)));
  const options = { id, duration: 450, easing: 'cubic-bezier(.2,.7,.2,1)' };
  box.animate([{ height: `${height}px`, overflow: 'clip' }, { height: `${box.offsetHeight}px`, overflow: 'clip' }], options);
  movers.forEach((m, i) => {
    const from = before[i], to = after[i];
    if (!to) return;
    m.animate([from ? { opacity: from.opacity, transform: `translate(${from.x - to.x}px,${from.y - to.y}px)` } : { opacity: 0, transform: 'scale(.96)' },
      { opacity: 1, transform: 'none' }], options);
  });
}

// Фильтры расписания и блога; повторный клик сбрасывает
for (const group of $$('.filters')) {
  const buttons = $$('button', group);
  const box = document.querySelector('[data-filterable]');
  const cards = $$('[data-cat]', box);
  group.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const off = b.getAttribute('aria-pressed') === 'true' || b.dataset.filter === 'all';
    const f = off ? 'all' : b.dataset.filter;
    for (const x of buttons) x.setAttribute('aria-pressed', String(x.dataset.filter === f));
    regroup(box, cards, (c) => f === 'all' || c.dataset.cat.split(' ').includes(f));
  });
}

// Отзывы: объёмная карусель без остановки вращается по кругу, под мышью замедляется
const quotes = document.querySelector('.quotes');
if (quotes) {
  let cards = $$('.quote', quotes);
  const size = cards.length;
  const middle = (c) => c.offsetLeft + c.offsetWidth / 2 - quotes.clientWidth / 2;
  if (!motion) { // без анимаций: обычная лента, листается вручную
    const mark = () => {
      const best = cards.reduce((a, b) => Math.abs(middle(a) - quotes.scrollLeft) <= Math.abs(middle(b) - quotes.scrollLeft) ? a : b);
      for (const c of cards) c.classList.toggle('on', c === best);
    };
    quotes.scrollLeft = middle(cards[1]);
    quotes.addEventListener('scroll', mark, { passive: true });
    for (const c of cards) c.addEventListener('click', () => { quotes.scrollLeft = middle(c); });
  } else {
    quotes.classList.add('ring');
    // копии с обеих сторон, чтобы лента была без конца
    const copy = () => cards.map((c) => { const d = c.cloneNode(true); d.setAttribute('aria-hidden', 'true'); return d; });
    const before = copy(), after = copy();
    quotes.prepend(...before);
    quotes.append(...after);
    cards = [...before, ...cards, ...after];
    for (const a of quotes.getAnimations({ subtree: true })) if (a.animationName) a.startTime = 0; // ленты в копиях идут одинаково

    let spots, step, pos, shown;
    const measure = () => {
      const at = step ? (pos - spots[0]) / step : size + 1;
      spots = cards.map(middle);
      step = spots[1] - spots[0];
      pos = spots[0] + at * step;
    };
    const draw = () => {
      quotes.scrollLeft = pos;
      shown = quotes.scrollLeft; // браузер округляет прокрутку, доли пикселя добавляем сдвигом карточек
      quotes.style.setProperty('--r', `${(shown - pos).toFixed(3)}px`);
      const on = Math.round((pos - spots[0]) / step) % size;
      cards.forEach((c, i) => {
        const d = (spots[i] - pos) / step; // 0 — в центре, ±1 — соседние
        const m = Math.min(1, Math.abs(d)); // центральная карточка приподнята, остальные стоят в один ряд ниже
        c.style.setProperty('--d', d.toFixed(4));
        c.style.setProperty('--m', (m * m * (3 - 2 * m)).toFixed(4));
        c.style.zIndex = Math.abs(d) < .5 ? 2 : 1;
        c.classList.toggle('on', i % size === on);
      });
    };
    measure();
    draw();

    let visible = false, frame = 0, last = 0, speed = 0, wait = 0, held = false, mouse = null, checked = 0, glide = null;
    const light = () => { // горит карточка под мышью вместе со своими копиями
      const c = mouse && document.elementFromPoint(mouse.x, mouse.y)?.closest('.quote');
      const i = c ? cards.indexOf(c) % size : -1;
      cards.forEach((x, k) => x.classList.toggle('lit', k % size === i));
    };
    const turn = (now) => {
      const dt = Math.min(50, Math.max(0, now - last));
      last = now;
      frame = visible ? requestAnimationFrame(turn) : 0;
      if (now - checked > 100) { checked = now; light(); }
      if (held || now < wait) { speed = 0; return; }
      if (glide) { // клик по карточке: плавно ставим её в центр
        const t = Math.min(1, (now - glide.start) / 1100);
        pos = glide.from + (glide.to - glide.from) * (t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
        if (t === 1) { glide = null; speed = 0; wait = now + 2500; }
      } else {
        const goal = quotes.matches(':focus-visible') ? 0 : step / 7000 * (mouse ? .3 : 1); // карточка за 7 секунд
        speed += (goal - speed) * (1 - Math.exp(-dt / 500));
        pos += speed * dt;
        const round = step * size;
        if (pos >= spots[size * 2]) pos -= round;
        else if (pos < spots[size]) pos += round;
      }
      draw();
    };
    new IntersectionObserver(([x]) => {
      visible = x.isIntersecting;
      if (visible && !frame) { last = performance.now(); frame = requestAnimationFrame(turn); }
    }).observe(quotes);

    quotes.addEventListener('scroll', () => { // листают пальцем или тачпадом
      if (Math.abs(quotes.scrollLeft - shown) < 2) return;
      pos = quotes.scrollLeft;
      glide = null;
      wait = performance.now() + 700;
      draw();
    }, { passive: true });
    quotes.addEventListener('touchstart', () => { held = true; glide = null; }, { passive: true });
    for (const type of ['touchend', 'touchcancel']) quotes.addEventListener(type, () => { held = false; wait = performance.now() + 700; }, { passive: true });
    for (const type of ['pointerover', 'pointermove']) quotes.addEventListener(type, (e) => { if (e.pointerType === 'mouse') mouse = { x: e.clientX, y: e.clientY }; });
    quotes.addEventListener('pointerleave', () => { mouse = null; });
    quotes.addEventListener('click', (e) => {
      const c = e.target.closest('.quote');
      if (c) { wait = 0; glide = { from: pos, to: spots[cards.indexOf(c)], start: performance.now() }; }
    });
    addEventListener('resize', () => { measure(); draw(); });
    document.fonts.ready.then(() => { measure(); draw(); });
  }
}

// Формы: заявка уходит в api/send.mjs, а оттуда в Telegram
function openMail(name, data) {
  const body = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
  location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(name)}&body=${encodeURIComponent(body)}`;
}
for (const form of $$('[data-form]')) {
  const note = form.querySelector('.form-note');
  const button = form.querySelector('[type=submit]');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const name = form.dataset.form;
    const byMail = () => { openMail(name, data); note.textContent = 'Your e-mail app should open with a ready message. Please press send there.'; };
    if (location.protocol === 'file:') return byMail();
    note.textContent = 'Sending…';
    button.disabled = true;
    try {
      const res = await fetch('/api/send', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ form: name, ...data }) });
      if ([404, 405, 503].includes(res.status)) return byMail(); // на хостинге нет функции или не настроен бот
      if (!res.ok) throw new Error(res.status);
      form.reset();
      note.textContent = 'Thank you! We have received your message.';
    } catch {
      note.textContent = `Could not send. Please try again or write to ${CONTACT_EMAIL}.`;
    } finally { button.disabled = false; }
  });
}

// Анимации. При системной настройке «уменьшить движение» ничего не запускается
if (motion) {
  // Голова на первом экране следует за курсором
  const portrait = document.querySelector('.portrait');
  if (portrait && matchMedia('(hover: hover)').matches) addEventListener('pointermove', (e) => {
    portrait.style.setProperty('--mx', (e.clientX / innerWidth * 2 - 1).toFixed(3));
    portrait.style.setProperty('--my', (e.clientY / innerHeight * 2 - 1).toFixed(3));
  }, { passive: true });

  // Роботы выезжают вслед за прокруткой и прячутся при прокрутке назад; как именно — в styles.css
  const robots = $$('.portrait, .mission > img, .vision > img').map((el) => ({ el, p: null }));
  const progress = (el) => {
    if (el.matches('.portrait')) return 1 - (1 - Math.min(1, Math.max(0, scrollY / (innerHeight * .45)))) ** 2; // около 5 движений колеса
    let top = 0; // без учёта сдвига самой анимации
    for (let n = el; n; n = n.offsetParent) top += n.offsetTop;
    if (top < scrollY + innerHeight * 2) el.loading = 'eager';
    let start = top - innerHeight * .9;
    let end = start + innerHeight * .9;
    end = Math.min(end, document.documentElement.scrollHeight - innerHeight);
    if (end <= start) return 1;
    const t = Math.min(1, Math.max(0, (scrollY - start) / (end - start)));
    return 1 - (1 - t) ** 1.25;
  };
  let frame = 0;
  let last = 0;
  const follow = (now) => {
    const dt = Math.min(50, Math.max(0, now - last));
    last = now;
    frame = 0;
    for (const r of robots) {
      const goal = progress(r.el);
      if (r.p === goal) continue;
      r.p = r.p === null || Math.abs(goal - r.p) < .0008 ? goal : r.p + (goal - r.p) * (1 - Math.exp(-dt / (r.el.matches('.portrait') ? 110 : 260))); // плавно догоняем прокрутку
      r.el.style.setProperty('--p', r.p.toFixed(4));
      if (r.p !== goal && !frame) frame = requestAnimationFrame(follow);
    }
  };
  const wake = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(follow); } };
  if (robots.length) {
    follow(performance.now());
    for (const type of ['scroll', 'resize', 'load']) addEventListener(type, wake, { passive: true });
  }

  // Блоки ниже первого экрана появляются при прокрутке
  show = new IntersectionObserver((entries) => {
    entries.filter((x) => x.isIntersecting).forEach(({ target }, i) => {
      show.unobserve(target);
      target.style.opacity = '';
      target.animate([{ opacity: 0, transform: 'translateY(36px)' }, { opacity: 1, transform: 'none' }],
        { duration: 1100, delay: Math.min(i, 5) * 90, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  for (const el of $$('main section h2, .item, .names li, .slot, .ticket, .news-card, .ev, .stat, .sp-photo, .agency-c > p, .faq details, .divider')) {
    if (el.closest('.mail, .divider h2') || el.getBoundingClientRect().top < innerHeight) continue;
    el.style.opacity = 0;
    show.observe(el);
  }

  // Счётчики
  const count = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      count.unobserve(target);
      const node = target.lastChild;
      const final = node.data;
      const end = Number(final.replace(/\D/g, ''));
      const start = performance.now();
      target.style.minWidth = `${target.offsetWidth}px`; // соседние цифры не прыгают
      requestAnimationFrame(function tick(now) {
        const t = Math.min(1, Math.max(0, (now - start) / 1600));
        node.data = t < 1 ? final.replace(/[\d,]+/, Math.round(end * (1 - (1 - t) ** 3)).toLocaleString('en-US')) : final;
        if (t < 1) requestAnimationFrame(tick); else target.style.minWidth = '';
      });
    }
  }, { threshold: .6 });
  for (const el of $$('.stats b, .stat b')) count.observe(el);
}
