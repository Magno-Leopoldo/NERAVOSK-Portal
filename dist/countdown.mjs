export function remainingTime(target, now = Date.now()) {
  if (!Number.isFinite(target) || !Number.isFinite(now)) return null;
  const totalSeconds = Math.max(0, Math.ceil((target - now) / 1000));
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor(totalSeconds / 3600) % 24,
    minutes: Math.floor(totalSeconds / 60) % 60,
    seconds: totalSeconds % 60,
    ended: totalSeconds === 0,
  };
}

if (typeof document !== 'undefined') {
  const clock = document.querySelector('.launch-clock');
  const status = document.querySelector('#countdown-status');
  const launchDate = document.querySelector('.launch-date');
  const launchDownload = document.querySelector('.launch-download');
  let interval;
  async function startCountdown() {
    try {
      const response = await fetch('releases.json', { cache: 'no-cache' });
      if (!response.ok) throw new Error('Schedule unavailable');
      const schedule = await response.json();
      const target = Date.parse(schedule.scheduled_launch_at);
      if (!Number.isFinite(target)) throw new Error('Invalid schedule');
      function update() {
        const time = remainingTime(target);
        for (const unit of ['days', 'hours', 'minutes', 'seconds']) {
          clock.querySelector(`[data-countdown="${unit}"]`).textContent = String(time[unit]).padStart(2, '0');
        }
        const phrase = (value, unit) => `${value} ${unit}${value === 1 ? '' : 's'}`;
        clock.setAttribute('aria-label', `${phrase(time.days, 'dia')}, ${phrase(time.hours, 'hora')}, ${phrase(time.minutes, 'minuto')} e ${phrase(time.seconds, 'segundo')} para a Alpha 01`);
        if (time.ended) {
          clearInterval(interval);
          if (status.textContent !== 'Alpha 01 Experimental disponível') status.textContent = 'Alpha 01 Experimental disponível';
          clock.hidden = true;
          if (launchDate) launchDate.hidden = true;
          if (launchDownload) launchDownload.hidden = false;
        }
        return time.ended;
      }
      if (!update()) interval = setInterval(() => { if (!document.hidden) update(); }, 1000);
      document.addEventListener('visibilitychange', () => { if (!document.hidden) update(); });
    } catch {
      status.textContent = '06/12, às 14h · horário de Brasília';
      clock.setAttribute('aria-label', 'Contagem indisponível. Lançamento previsto para 6 de dezembro de 2026, às 14 horas de Brasília.');
    }
  }
  if (clock && status) startCountdown();
}
