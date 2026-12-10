const dialog = document.querySelector('.media-dialog');
const title = dialog.querySelector('h1');
const players = Array.from(dialog.querySelectorAll('audio, video'));
let active;

for (const link of document.querySelectorAll('[data-media]')) {
  link.addEventListener('click', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (typeof dialog.showModal !== 'function') return;
    event.preventDefault();
    active = dialog.querySelector(link.dataset.media);
    for (const player of players) player.hidden = player !== active;
    title.textContent = link.dataset.title;
    active.src = link.href;
    dialog.showModal();
    active.play().catch(() => {});
  });
}

dialog.addEventListener('close', () => {
  if (!active) return;
  active.pause();
  active.removeAttribute('src');
  active.load();
});
