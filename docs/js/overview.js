/* OVERVIEW: press O to see all slides small, and pick one. */
const overview = $('#overview');

function openOverview() {
  overview.innerHTML = slides
    .map((html, i) => {
      const name = (html.match(/<h1 aria-label="([^"]+)"/) || [])[1] || 'Print_RTR';
      return `<button class="thumb" aria-label="Slide ${i + 1}: ${name}"${i === cur ? ' aria-current="true"' : ''}>
        <section inert style="width:${layout.W}px;height:${layout.H}px">${html}</section></button>`;
    })
    .join('');
  overview.querySelectorAll('[data-r]').forEach((e) => (e.style.rotate = e.dataset.r + 'deg'));
  overview.showModal();
  sizeThumbs();
  overview.children[cur].focus();
}

const sizeThumbs = () => {
  if (!overview.open) return;
  const k = overview.children[0].clientWidth / layout.W;
  overview.style.setProperty('--k', k);
  overview.style.gridAutoRows = k * layout.H + 'px';
};
addEventListener('resize', sizeThumbs);

overview.addEventListener('click', (e) => {
  const thumb = e.target.closest('.thumb');
  overview.close();
  if (thumb) go([...overview.children].indexOf(thumb));
});
overview.addEventListener('close', () => overview.replaceChildren());

/* arrow keys walk through the small slides; Enter and Escape are done by the browser */
function overviewKey(e) {
  const all = [...overview.children],
    now = all.indexOf(document.activeElement),
    perRow = all.filter((b) => b.offsetTop === all[0].offsetTop).length;
  const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: perRow, ArrowUp: -perRow }[e.key];
  if (step) all[Math.max(0, Math.min(all.length - 1, now + step))].focus();
  else if (e.key === 'o' || e.key === 'O') overview.close();
  else return;
  e.preventDefault();
}
