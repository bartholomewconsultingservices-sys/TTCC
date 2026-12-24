const photo = document.querySelector('.pass-photo img');
const original = photo.getAttribute('src');
const pass = original.replace('-scene.webp', '');
const descriptions = {
  livery: ['Cleaning a green coupe’s wheel', 'Wiping a blue roadster’s windshield'],
  paddock: ['White coupe under a blue paddock tent'],
  trackside: ['Checking tire pressure in the paddock', 'Checking oil under an open hood'],
  'full-support': ['Photographer covering a track session', 'Pit crew attending a silver coupe']
};
const labels = [photo.alt, ...descriptions[pass]];
let index = Math.floor(Math.random() * labels.length);
function changePhoto() {
  try {
    const key = 'ttcc-pass-photo-' + pass;
    const last = localStorage.getItem(key);
    if (last !== null && /^[0-2]$/.test(last)) index = (Number(last) + 1) % labels.length;
    localStorage.setItem(key, String(index));
  } catch { /* Rotation still works for this page when storage is unavailable. */ }
  photo.src = index ? pass + '-scene-' + index + '.webp' : original;
  photo.alt = labels[index];
}
changePhoto();
window.addEventListener('pageshow', event => {
  if (event.persisted) changePhoto();
});
