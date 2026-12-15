// Sábado 9 de enero 2027, 21:00 hora de Chile (verano, UTC-3)
const START = new Date('2027-01-09T21:00:00-03:00');
const END = new Date(START.getTime() + 8 * 60 * 60 * 1000);

const timer = document.getElementById('timer');
const msg = document.getElementById('timer-msg');
const title = document.querySelector('.countdown .section-title');
const pad = (n) => String(n).padStart(2, '0');

function tick() {
  const now = Date.now();
  let diff = START - now;

  if (diff <= 0) {
    timer.hidden = true;
    msg.hidden = false;
    if (now < END) {
      title.textContent = 'Misión en curso';
      msg.textContent = '¡Corre al quincho!';
    } else {
      title.textContent = 'Misión superada';
      msg.textContent = '¡Gracias por venir!';
    }
    return false;
  }

  const s = Math.floor(diff / 1000);
  document.getElementById('t-d').textContent = pad(Math.floor(s / 86400));
  document.getElementById('t-h').textContent = pad(Math.floor((s % 86400) / 3600));
  document.getElementById('t-m').textContent = pad(Math.floor((s % 3600) / 60));
  document.getElementById('t-s').textContent = pad(s % 60);
  return true;
}

if (tick()) {
  const id = setInterval(() => { if (!tick()) clearInterval(id); }, 1000);
}
