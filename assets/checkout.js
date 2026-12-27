// Демо-покупка: билет рисуется в браузере, данные никуда не отправляются.
const form = document.querySelector('.checkout-form');
const canvas = document.querySelector('.pass canvas');
const save = document.querySelector('.pass-save');
const note = form.querySelector('.form-note');
const ctx = canvas.getContext('2d');
const qty = form.elements.qty;
let number = '';

const wanted = new URLSearchParams(location.search).get('ticket');
const radio = [...form.elements.ticket].find((r) => r.value.toLowerCase() === wanted);
if (radio) radio.checked = true;

const order = () => {
  const tier = form.querySelector('[name=ticket]:checked');
  const count = Math.min(10, Math.max(1, Math.trunc(Number(qty.value)) || 1));
  return { tier: tier.value, count, total: tier.dataset.price * count, name: form.elements.name.value.trim() };
};

function text(str, x, y, size, { color = '#f2f2f2', weight = 800, align = 'left', max } = {}) {
  ctx.font = `${weight} ${size}px "Archivo Display", Arial, sans-serif`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.fillText(str, x, y, max);
}

function drawQr(value, x, y, size) {
  const qr = qrcode(0, 'M');
  qr.addData(value);
  qr.make();
  const n = qr.getModuleCount();
  const cell = Math.floor(size / (n + 8)); // 4 модуля пустого поля с каждой стороны
  const pad = Math.floor((size - cell * n) / 2);
  ctx.fillStyle = '#fff';
  ctx.fillRect(x, y, size, size);
  ctx.fillStyle = '#000';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) ctx.fillRect(x + pad + c * cell, y + pad + r * cell, cell, cell);
}

function draw() {
  const o = order();
  form.querySelector('.total b').textContent = `$${o.total}`;
  ctx.fillStyle = '#1c1c1c';
  ctx.fillRect(0, 0, 720, 1120);
  ctx.fillStyle = '#8fff00';
  ctx.fillRect(0, 0, 720, 130);
  text('GAZEFLOW', 44, 86, 58, { color: '#171717' });
  text('DEMO', 676, 82, 40, { color: '#171717', align: 'right' });
  text(o.tier.toUpperCase(), 44, 240, 74);
  text('TICKET', 676, 240, 40, { align: 'right', color: '#8fff00' });
  [['GUEST', o.name || 'Your name', 44, 330, 632], ['DATE', '16–18 March, 2023', 44, 430, 330], ['PLACE', 'Texas, USA', 400, 430, 276],
    ['ADMITS', String(o.count), 44, 530, 330], ['TOTAL', `$${o.total}`, 400, 530, 276]].forEach(([label, value, x, y, max]) => {
    text(label, x, y, 20, { color: '#929292', weight: 500 });
    text(value, x, y + 40, 34, { max });
  });
  ctx.strokeStyle = '#555';
  ctx.lineWidth = 3;
  ctx.setLineDash([12, 12]);
  ctx.beginPath(); ctx.moveTo(0, 620); ctx.lineTo(720, 620); ctx.stroke();
  if (number) {
    drawQr(`GAZEFLOW DEMO TICKET\n${number}\n${o.tier} x${o.count}\nNot valid for entry`, 190, 655, 340);
  } else {
    ctx.strokeRect(190, 655, 340, 340);
    text('QR CODE', 360, 837, 34, { color: '#929292', weight: 500, align: 'center' });
  }
  ctx.setLineDash([]);
  text(number || 'PREVIEW', 360, 1045, 34, { align: 'center' });
  text('DEMO TICKET, NOT VALID FOR ENTRY', 360, 1085, 22, { color: '#8fff00', weight: 600, align: 'center' });
  canvas.setAttribute('aria-label', `Demo ticket: ${o.tier}, admits ${o.count}, total $${o.total}${number ? `, number ${number}` : ', preview'}`);
}

form.addEventListener('click', (e) => {
  const step = e.target.closest('[data-step]');
  if (!step) return;
  qty.value = Math.min(10, Math.max(1, order().count + Number(step.dataset.step)));
  reset();
});
const reset = () => { number = ''; save.hidden = true; note.textContent = ''; draw(); };
form.addEventListener('input', reset);
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const bytes = crypto.getRandomValues(new Uint8Array(4));
  number = `GF-${[...bytes].map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
  draw();
  save.hidden = false;
  note.textContent = 'Your demo ticket is ready. No payment was taken.';
  if (matchMedia('(max-width: 1099.98px)').matches) canvas.scrollIntoView({ block: 'start', behavior: 'smooth' });
});
save.addEventListener('click', () => {
  canvas.toBlob((blob) => {
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `${number}.png` });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
});

draw();
Promise.all([500, 800].map((w) => document.fonts.load(`${w} 40px "Archivo Display"`))).then(draw, draw);
