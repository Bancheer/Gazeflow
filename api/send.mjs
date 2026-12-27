// Принимает заявку с сайта и пересылает её в Telegram.
// Токен бота хранится только на сервере: TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID (см. .env.example).
const FIELDS = { name: 100, topic: 300, email: 200, phone: 50 };
const reply = (status, message) => Response.json({ message }, { status });

export async function POST(request) {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat } = process.env;
  if (!token || !chat) return reply(503, 'Telegram is not configured');

  let data;
  try { data = await request.json(); } catch { return reply(400, 'Bad request'); }
  if (!data || typeof data !== 'object') return reply(400, 'Bad request');
  if (data.website) return reply(200, 'OK'); // скрытое поле заполняют только боты

  const clean = {};
  for (const [key, max] of Object.entries(FIELDS)) {
    const value = String(data[key] ?? '').trim();
    if (value.length > max) return reply(400, `${key} is too long`);
    if (value) clean[key] = value;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email ?? '')) return reply(400, 'Invalid e-mail');

  const title = data.form === 'Newsletter' ? 'GazeFlow: подписка на рассылку' : 'GazeFlow: новая заявка';
  const text = [title, '', ...Object.entries(clean).map(([k, v]) => `${k}: ${v}`)].join('\n');
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text, link_preview_options: { is_disabled: true } }),
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) return reply(200, 'OK');
    console.error('Telegram:', res.status, (await res.json().catch(() => ({}))).description);
  } catch (e) { console.error('Telegram:', e.name); }
  return reply(502, 'Telegram did not accept the message');
}
