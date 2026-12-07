// Recurring workout reminders as a calendar file (Mon, Tue, Thu, Sat).
module.exports = (req, res) => {
  const q = req.query || {};
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(q.t || '18:00'));
  const hh = m ? Math.min(23, +m[1]) : 18, mm = m ? Math.min(59, +m[2]) : 0;
  const pl = q.l === 'pl', g = q.g === '1';
  const days = g ? [1, 2, 3, 4, 5, 6] : [1, 2, 4, 6];
  const title = g ? (pl ? 'Be Stronger: lekki trening / spacer 🩺' : 'Be Stronger: hafif antrenman / yürüyüş 🩺') : (pl ? 'Be Stronger: trening 20 min 💪' : 'Be Stronger: 20 dk antrenman 💪');
  const desc = pl ? 'Czas na trening! https://egzersiz-programi.vercel.app' : 'Antrenman zamanı! https://egzersiz-programi.vercel.app';
  const d = new Date();
  while (!days.includes(d.getUTCDay())) d.setUTCDate(d.getUTCDate() + 1);
  const p = n => String(n).padStart(2, '0');
  const day = `${d.getUTCFullYear()}${p(d.getUTCMonth() + 1)}${p(d.getUTCDate())}`;
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Be Stronger//TR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:be-stronger-${day}-${hh}${mm}@egzersiz-programi.vercel.app`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${day}T${p(hh)}${p(mm)}00`,
    'DURATION:PT20M',
    `RRULE:FREQ=WEEKLY;BYDAY=${g ? 'MO,TU,WE,TH,FR,SA' : 'MO,TU,TH,SA'}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${desc}`,
    'URL:https://egzersiz-programi.vercel.app',
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${title}`, 'TRIGGER:-PT10M', 'END:VALARM',
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${title}`, 'TRIGGER:PT0M', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR', ''
  ].join('\r\n');
  res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
  res.setHeader('Content-Disposition', 'inline; filename="be-stronger.ics"');
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).send(ics);
};
