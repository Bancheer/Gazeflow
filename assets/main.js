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

// Отзывы: карусель крутится сама по кругу и ждёт, пока на ней мышь, палец или фокус
const quotes = document.querySelector('.quotes');
if (quotes) {
  let cards = $$('.quote', quotes);
  const size = cards.length;
  if (motion) { // копии с обеих сторон, чтобы круг был без конца
    const copy = () => cards.map((c) => { const d = c.cloneNode(true); d.setAttribute('aria-hidden', 'true'); return d; });
    const before = copy(), after = copy();
    quotes.prepend(...before);
    quotes.append(...after);
    cards = [...before, ...cards, ...after];
    for (const a of quotes.getAnimations({ subtree: true })) if (a.animationName) a.startTime = 0; // ленты в копиях идут одинаково
  }
  const center = (c) => c.offsetLeft + c.offsetWidth / 2 - quotes.clientWidth / 2;
  const current = () => cards.reduce((best, c, i) => Math.abs(center(c) - quotes.scrollLeft) < Math.abs(center(cards[best]) - quotes.scrollLeft) ? i : best, 0);
  const mark = () => { const on = current() % size; cards.forEach((c, i) => c.classList.toggle('on', i % size === on)); };

  let gliding = 0;
  const rewind = () => { // незаметно возвращаемся с копии на такую же карточку в середине
    const i = current();
    if (cards.length > size && (i < size || i >= size * 2)) quotes.scrollLeft += center(cards[size + i % size]) - center(cards[i]);
  };
  const glide = (index) => {
    cancelAnimationFrame(gliding);
    const from = quotes.scrollLeft, to = center(cards[index]), start = performance.now();
    if (!motion) { quotes.scrollLeft = to; return; }
    quotes.style.scrollSnapType = 'none';
    const step = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / 1500));
      quotes.scrollLeft = from + (to - from) * (t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
      if (t < 1) gliding = requestAnimationFrame(step);
      else { gliding = 0; quotes.style.scrollSnapType = ''; }
    };
    gliding = requestAnimationFrame(step);
  };

  quotes.scrollLeft = center(cards[cards.length > size ? size + 1 : 1]);
  mark();
  quotes.addEventListener('scroll', mark, { passive: true });
  quotes.addEventListener('click', (e) => {
    const c = e.target.closest('.quote');
    if (c) glide(cards.indexOf(c));
  });

  if (motion) {
    const hover = matchMedia('(hover: hover)');
    let visible = false, next = 0, touched = 0;
    new IntersectionObserver(([x]) => { visible = x.isIntersecting; next = performance.now() + 2500; }, { threshold: .4 }).observe(quotes);
    const stop = () => { // человек листает сам
      touched = performance.now();
      cancelAnimationFrame(gliding);
      gliding = 0;
      quotes.style.scrollSnapType = '';
    };
    for (const type of ['touchstart', 'touchmove', 'wheel']) quotes.addEventListener(type, (e) => { if (type !== 'wheel' || Math.abs(e.deltaX) > Math.abs(e.deltaY)) stop(); }, { passive: true });
    setInterval(() => {
      const now = performance.now();
      if (gliding || !visible || document.hidden) return;
      if ((hover.matches && quotes.matches(':hover')) || quotes.matches(':focus-visible') || (touched && now - touched < 6000)) { next = Math.max(next, now + 1200); return; }
      if (now < next) return;
      rewind();
      glide(current() + 1);
      next = now + 1500 + 4500;
    }, 200);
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
  const robots = $$('.portrait, .about-img, .attend-img, .mission > img, .vision > img, .speak-img, .more-img, .reach img, .mail-head').map((el) => ({ el, p: null }));
  const progress = (el) => {
    let top = 0; // без учёта сдвига самой анимации
    for (let n = el; n; n = n.offsetParent) top += n.offsetTop;
    if (top < scrollY + innerHeight * 2) el.loading = 'eager';
    let start = top - innerHeight * .9;
    let end = start + innerHeight * .9;
    if (start < 0) { start = 0; end = innerHeight * .65; } // картинка с первого экрана ждёт начала прокрутки
    end = Math.min(end, document.documentElement.scrollHeight - innerHeight);
    if (end <= start) return 1;
    const t = Math.min(1, Math.max(0, (scrollY - start) / (end - start)));
    return 1 - (1 - t) ** 1.25;
  };
  // Картинка на About раскрывается закручивающейся спиралью: круг в центре растёт, от него расходятся завитки
  const spiral = (el, p) => {
    if (p >= 1) return 'none';
    const w = el.offsetWidth, h = el.offsetHeight, cx = w * .46, cy = h * .42;
    const far = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy));
    const arms = 5, steps = 22;
    const length = w * (.2 + .5 * p); // длина завитка
    const core = w * .035 + (far - w * .035) * p ** 2.2; // уже открытый круг
    const points = [];
    const add = (r, a) => points.push(`${(cx + r * Math.cos(a)).toFixed(1)}px ${(cy + r * Math.sin(a)).toFixed(1)}px`);
    for (let k = 0; k < arms; k++) {
      const edge = (i, side) => {
        const t = i / steps;
        add(core + length * t, (k / arms + p * .55) * 2 * Math.PI + t * 2.6 + side * Math.PI / arms * (1 - t) ** 1.3);
      };
      for (let i = 0; i <= steps; i++) edge(i, -1);
      for (let i = steps - 1; i >= 0; i--) edge(i, 1);
    }
    return `polygon(${points.join()})`;
  };
  let frame = 0;
  let last = 0;
  const follow = (now) => {
    const k = 1 - Math.exp(-Math.min(50, Math.max(0, now - last)) / 260); // плавно догоняем прокрутку
    last = now;
    frame = 0;
    for (const r of robots) {
      const goal = progress(r.el);
      if (r.p === goal) continue;
      r.p = r.p === null || Math.abs(goal - r.p) < .0008 ? goal : r.p + (goal - r.p) * k;
      r.el.style.setProperty('--p', r.p.toFixed(4));
      if (r.el.matches('.about-img')) r.el.style.clipPath = spiral(r.el, r.p);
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
