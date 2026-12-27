// Куда отправлять формы. Пока пусто, открывается письмо на CONTACT_EMAIL.
// Укажите адрес, принимающий POST с JSON (Formspree, свой API и т. п.).
const FORM_ENDPOINT = '';
const CONTACT_EMAIL = 'event@gatherflow.com';

const $$ = (s, root = document) => [...root.querySelectorAll(s)];

// Мобильное меню
const menu = document.querySelector('.menu');
document.querySelector('.burger').addEventListener('click', () => menu.showModal());
menu.addEventListener('click', (e) => { if (e.target === menu || e.target.closest('.menu-close')) menu.close(); });
matchMedia('(min-width: 640px)').addEventListener('change', () => menu.close());

// Фильтры расписания и блога; повторный клик сбрасывает
for (const group of $$('.filters')) {
  const buttons = $$('button', group);
  const cards = $$('[data-filterable] [data-cat]');
  group.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const off = b.getAttribute('aria-pressed') === 'true' || b.dataset.filter === 'all';
    const f = off ? 'all' : b.dataset.filter;
    for (const x of buttons) x.setAttribute('aria-pressed', String(x.dataset.filter === f));
    for (const c of cards) c.hidden = f !== 'all' && !c.dataset.cat.split(' ').includes(f);
  });
}

// Отзывы: активна карточка, ближайшая к центру
const quotes = document.querySelector('.quotes');
if (quotes) {
  const cards = $$('.quote', quotes);
  const center = (c) => c.offsetLeft + c.offsetWidth / 2 - quotes.clientWidth / 2;
  const mark = () => {
    const best = cards.reduce((a, b) => Math.abs(center(a) - quotes.scrollLeft) <= Math.abs(center(b) - quotes.scrollLeft) ? a : b);
    for (const c of cards) c.classList.toggle('on', c === best);
  };
  quotes.scrollLeft = center(cards[1]);
  quotes.addEventListener('scroll', mark, { passive: true });
  for (const c of cards) c.addEventListener('click', () => quotes.scrollTo({ left: center(c), behavior: 'smooth' }));
}

// Формы
const want = new URLSearchParams(location.search).get('want');
const topic = document.querySelector('[name="topic"]');
if (want && topic) topic.value = want;

for (const form of $$('[data-form]')) {
  const note = form.querySelector('.form-note');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (!FORM_ENDPOINT) {
      const body = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
      location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(form.dataset.form)}&body=${encodeURIComponent(body)}`;
      note.textContent = 'Your e-mail app should open with a ready message. Please press send there.';
      return;
    }
    note.textContent = 'Sending…';
    try {
      const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ form: form.dataset.form, ...data }) });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      note.textContent = 'Thank you! We have received your message.';
    } catch {
      note.textContent = `Could not send. Please try again or write to ${CONTACT_EMAIL}.`;
    }
  });
}
