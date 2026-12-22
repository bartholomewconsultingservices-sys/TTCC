const month = document.querySelector('#month');
const grid = document.querySelector('#grid');
const form = document.querySelector('#booking');
const statusLine = document.querySelector('#status');
const entries = document.querySelector('#entries');
const today = new Intl.DateTimeFormat('en-CA', {timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
month.value = today.slice(0,7);
let selectedDay = '';
let sequence = 0;

async function refresh(message = '') {
  const request = ++sequence;
  form.hidden = true;
  selectedDay = '';
  grid.replaceChildren();
  entries.replaceChildren();
  statusLine.textContent = 'Checking availability…';
  const period = month.value;
  if (!period) { statusLine.textContent = 'Choose a month.'; return; }
  try {
    const response = await fetch('/api/calendar?month=' + period, {cache:'no-store'});
    if (!response.ok) throw Error();
    const rows = await response.json();
    if (request !== sequence) return;
    for (const row of rows) {
      const item = document.createElement('li');
      item.textContent = [row.day, row.time, row.event, row.venue, row.host].join(' · ');
      entries.append(item);
    }
    if (!rows.length) entries.textContent = 'No reservations this month.';
    const occupied = new Set(rows.map(row => row.day));
    for (const label of ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']) {
      const day = document.createElement('span'); day.textContent = label; grid.append(day);
    }
    const first = new Date(period + '-01T12:00:00');
    const count = new Date(first.getFullYear(),first.getMonth()+1,0).getDate();
    for (let n=1;n<=count;n++) {
      const date = period + '-' + String(n).padStart(2,'0');
      const button = document.createElement('button');
      button.textContent = n;
      if (n===1) button.style.gridColumnStart = first.getDay()+1;
      button.disabled = occupied.has(date) || date < today;
      button.classList.toggle('reserved',occupied.has(date));
      button.setAttribute('aria-label', date + (occupied.has(date) ? ' reserved' : ''));
      button.onclick = () => {
        grid.querySelector('[aria-pressed="true"]')?.removeAttribute('aria-pressed');
        button.setAttribute('aria-pressed','true');
        selectedDay = date; form.hidden = false;
        document.querySelector('#selected').textContent = date;
        form.elements.event.focus();
      };
      grid.append(button);
    }
    statusLine.textContent = message;
  } catch { if (request === sequence) statusLine.textContent = 'Availability could not be loaded. Refresh to retry.'; }
}
month.onchange = () => refresh();
form.onsubmit = async event => {
  event.preventDefault();
  const button = form.querySelector('button');
  button.disabled = true; month.disabled = true; grid.inert = true;
  try {
    const response = await fetch('/api/calendar', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({day:selectedDay,...Object.fromEntries(new FormData(form))})});
    if (response.status === 409) { await refresh('Another member reserved that date. Choose another day.'); return; }
    if (!response.ok) throw Error();
    const confirmation = await response.json();
    const confirmedDay = selectedDay;
    form.reset();
    await refresh('Reservation confirmed for ' + confirmedDay + '.');
    if (confirmation.notification === 'manual') {
      const link = document.createElement('a');
      link.textContent = 'Open email draft for the club organizer';
      link.href = 'mailto:' + confirmation.recipient + '?subject=' +
        encodeURIComponent(confirmation.subject) + '&body=' + encodeURIComponent(confirmation.text);
      statusLine.append(' To notify the organizer, send the prepared email. ', link);
    }
  } catch {statusLine.textContent='Could not confirm your reservation. Refresh to check the calendar before retrying.';}
  finally {button.disabled=false; month.disabled=false; grid.inert=false;}
};
refresh();
