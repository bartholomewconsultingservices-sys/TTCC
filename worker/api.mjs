export async function calendar(request, db, env = {}) {
  const url = new URL(request.url);
  const reply = (data,status=200) => Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
  if (request.method === 'GET') {
    const month = url.searchParams.get('month');
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) return reply({},400);
    const {results} = await db.prepare('SELECT day,time,event,venue,host FROM reservations WHERE day BETWEEN ? AND ? ORDER BY day').bind(month+'-01',month+'-31').all();
    return reply(results);
  }
  if (request.method !== 'POST') return reply({},405);
  if (request.headers.get('Origin') !== url.origin) return reply({},403);
  const data = await request.json().catch(()=>null);
  if (!data || typeof data.day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(data.day)) return reply({},400);
  const date = new Date(data.day+'T12:00:00Z');
  const today = new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  if (!Number.isFinite(+date) || date.toISOString().slice(0,10)!==data.day || data.day<today || !/^([01]\d|2[0-3]):[0-5]\d$/.test(data.time)) return reply({},400);
  const fields = [data.event,data.venue,data.host];
  if (fields.some(value=>typeof value!=='string' || !value.trim() || value.length>120)) return reply({},400);
  const result = await db.prepare('INSERT INTO reservations(day,time,event,venue,host) VALUES (?,?,?,?,?) ON CONFLICT(day) DO NOTHING').bind(data.day,data.time,...fields.map(value=>value.trim())).run();
  if (!result.meta.changes) return reply({},409);
  const recipient = 'antoinebarholomew@gmail.com';
  const subject = 'TTCC reservation confirmed for ' + data.day;
  const text = [
    'TTCC club calendar reservation',
    'Date: ' + data.day,
    'Start time (track local): ' + data.time,
    'Event: ' + data.event,
    'Track venue: ' + data.venue,
    'Host organization: ' + data.host
  ].join('\n');
  if (env.RESEND_API_KEY && env.TTCC_EMAIL_FROM) {
    try {
      const delivery = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: 'Bearer ' + env.RESEND_API_KEY,
          'Content-Type': 'application/json',
          'Idempotency-Key': 'ttcc-calendar-' + data.day
        },
        body: JSON.stringify({from:env.TTCC_EMAIL_FROM,to:[recipient],subject,text}),
        signal: AbortSignal.timeout(8000)
      });
      if (delivery.ok) return reply({notification:'accepted'},201);
    } catch {
      // A mail failure must never release a confirmed date.
    }
  }
  return reply({notification:'manual',recipient,subject,text},201);
}
