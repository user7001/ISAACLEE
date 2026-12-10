const dialog = document.querySelector('.media-dialog');
const title = dialog.querySelector('h1');
const players = Array.from(dialog.querySelectorAll('audio, video'));
const alternate = dialog.querySelector('.alternate-clip');
let active;
let clips = [];
let clipIndex = 0;

function playClip(index) {
  clipIndex = index;
  active.src = clips[index];
  if (alternate) alternate.textContent = index === 0 ? 'PLAY CLIP 2' : 'PLAY CLIP 1';
  active.play().catch(() => {});
}

if (alternate) {
  alternate.addEventListener('click', () => playClip(1 - clipIndex));
}

for (const link of document.querySelectorAll('[data-media]')) {
  link.addEventListener('click', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (typeof dialog.showModal !== 'function') return;
    event.preventDefault();
    active = dialog.querySelector(link.dataset.media);
    for (const player of players) player.hidden = player !== active;
    title.textContent = link.dataset.title;
    clips = [link.href];
    if (link.dataset.alternate) clips.push(link.dataset.alternate);
    if (alternate) alternate.hidden = clips.length < 2;
    dialog.showModal();
    playClip(0);
  });
}

dialog.addEventListener('close', () => {
  if (!active) return;
  active.pause();
  active.removeAttribute('src');
  active.load();
});
