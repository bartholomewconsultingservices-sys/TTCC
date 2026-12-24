const gallery = document.querySelector('.track-gallery');
const slides = [...gallery.querySelectorAll('figure')];
const controls = gallery.querySelector('.track-controls');
const [previous, toggle, next] = controls.querySelectorAll('button');
let current = 0;
let timer;
function step(direction) {
  slides[current].hidden = true;
  current = (current + direction + slides.length) % slides.length;
  slides[current].hidden = false;
}
function play(playing) {
  clearInterval(timer);
  timer = playing ? setInterval(() => step(1), 6000) : null;
  toggle.textContent = playing ? 'Pause' : 'Play';
}
function browse(direction) {
  play(false);
  step(direction);
}
previous.onclick = () => browse(-1);
next.onclick = () => browse(1);
toggle.onclick = () => play(!timer);
gallery.addEventListener('focusin', event => {
  if (event.target.closest('figure')) play(false);
});
controls.hidden = false;
play(!matchMedia('(prefers-reduced-motion: reduce)').matches);
