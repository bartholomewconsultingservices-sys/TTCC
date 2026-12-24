const page = document.querySelector('.screen-page');
const desktop = matchMedia('(min-width: 761px)');
function fitPage() {
  // The explicit viewport width keeps line wrapping stable as zoom changes.
  const scale = desktop.matches && page.offsetHeight
    ? Math.min(1, (document.documentElement.clientHeight - 2) / page.offsetHeight)
    : 1;
  page.style.zoom = String(scale);
}
let scheduled = false;
function scheduleFit() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    scheduled = false;
    fitPage();
  });
}
new ResizeObserver(scheduleFit).observe(page);
window.addEventListener('resize', scheduleFit);
document.fonts.ready.then(scheduleFit);
fitPage();
