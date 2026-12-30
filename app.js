'use strict';

// Set this to the paper's https://arxiv.org/abs/ URL when available.
const arxivUrl = '';
if (/^https:\/\/arxiv\.org\/abs\/\d{4}\.\d{4,5}(?:v\d+)?$/.test(arxivUrl)) {
  for (const link of document.querySelectorAll('a[data-paper]')) {
    link.href = arxivUrl;
    link.hidden = false;
  }
  document.querySelector('.modes-footnote').hidden = false;
}

const media = window.DOFI_MEDIA || [];
const categoryNames = {talking:'Talking', singing:'Singing', 'virtual-ip':'Virtual Character', 'virtual-animals':'Virtual Animals', ti2v:'TI2V'};
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let suppressClickUntil = 0;
const dialog = document.querySelector('#video-dialog');
const player = document.querySelector('#dialog-video');
const referenceDialog = document.querySelector('#reference-dialog');
let resumePlayerAfterReference = false;
let modalItem = null;

function durationLabel(seconds) {
  return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
}
function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function videoLabel(item) {
  const siblings = media.filter(m => m.category === item.category);
  return categoryNames[item.category] + ' video ' + (siblings.indexOf(item) + 1);
}
function previewVideo(item) {
  const video = document.createElement('video');
  video.poster = item.poster;
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.preload = 'none';
  video.setAttribute('aria-hidden', 'true');
  video.tabIndex = -1;
  return video;
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) player.pause();
});

const heroIds = ['R23-T12', 'R23-C09', 'S04', 'R23-A03', 'D14-I25'];
for (const id of heroIds) {
  const item = media.find(m => m.id === id);
  if (!item) continue;
  const button = element('button', 'hero-card');
  button.dataset.play = id;
  button.setAttribute('aria-label', 'Play ' + videoLabel(item));
  button.append(previewVideo(item));
  const play = element('span', 'hero-play', '▶');
  play.setAttribute('aria-hidden', 'true');
  button.append(play);
  document.querySelector('#hero-stage').append(button);
}
// Keep Singing in the middle of the five categories, including the mobile rail.
requestAnimationFrame(() => {
  const stage = document.querySelector('#hero-stage');
  const center = stage.children[2];
  if (center && stage.scrollWidth > stage.clientWidth) {
    stage.scrollLeft = center.offsetLeft + center.offsetWidth / 2 - stage.clientWidth / 2;
  }
});

function makeCard(item) {
  const article = element('article', 'video-card');
  const frame = element('div', 'media-frame');
  const button = element('button', 'media-button');
  button.dataset.play = item.id;
  button.setAttribute('aria-label', 'Play ' + videoLabel(item) + (item.hasAudio ? ' with sound' : ''));
  button.append(previewVideo(item));
  const play = element('span', 'video-open', '▶');
  play.setAttribute('aria-hidden', 'true');
  button.append(play, element('span', 'video-duration', durationLabel(item.duration)));
  frame.append(button);
  if (item.reference) {
    const reference = element('button', 'reference-peek');
    reference.dataset.reference = item.id;
    reference.setAttribute('aria-label', 'Enlarge reference image for ' + videoLabel(item));
    reference.setAttribute('aria-haspopup', 'dialog');
    const image = document.createElement('img');
    reference.hidden = true;
    image.alt = '';
    image.loading = 'eager';
    image.addEventListener('load', () => { reference.hidden = false; }, {once:true});
    image.addEventListener('error', () => reference.remove(), {once:true});
    image.src = item.reference;
    reference.append(image, element('span', '', 'Reference ↗'));
    frame.append(reference);
  }
  article.append(frame);
  if (item.category === 'ti2v') {
    const prompt = element('div', 'prompt-block');
    prompt.append(element('span', '', 'PROMPT'), element('p', '', '“' + item.prompt + '”'));
    article.append(prompt);
  }
  return article;
}
const rails = [...document.querySelectorAll('.video-rail')];
for (const rail of rails) {
  const section = rail.closest('.showcase');
  const items = media.filter(m => m.category === section.dataset.category);
  rail.append(...items.map(makeCard));
  const buttons = [...section.querySelectorAll('[data-scroll]')];
  function updateControls() {
    const card = rail.querySelector('.video-card');
    const increment = card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).gap) : 1;
    const position = Math.min(items.length, Math.round(rail.scrollLeft / increment) + 1);
    section.querySelector('.rail-position').textContent = String(position).padStart(2, '0') + ' / ' + String(items.length).padStart(2, '0');
    buttons[0].disabled = rail.scrollLeft < 3;
    buttons[1].disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 3;
  }
  function move(direction) {
    const card = rail.querySelector('.video-card');
    if (!card) return;
    const increment = card.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).gap);
    rail.scrollBy({left:direction * increment, behavior:reducedMotion.matches ? 'instant' : 'smooth'});
  }
  buttons.forEach(button => button.addEventListener('click', () => move(Number(button.dataset.scroll))));
  rail.addEventListener('scroll', updateControls, {passive:true});
  rail.addEventListener('keydown', event => {
    if (event.target !== rail) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  let drag = null;
  rail.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    drag = {id:event.pointerId, x:event.clientX, scroll:rail.scrollLeft, moved:false};
  });
  rail.addEventListener('pointermove', event => {
    if (!drag) return;
    const delta = event.clientX - drag.x;
    if (!drag.moved && Math.abs(delta) > 7) {
      drag.moved = true;
      rail.setPointerCapture(drag.id);
      rail.classList.add('dragging');
    }
    if (drag.moved) { event.preventDefault(); rail.scrollLeft = drag.scroll - delta; }
  });
  function endDrag() {
    if (!drag) return;
    if (drag.moved) suppressClickUntil = Date.now() + 300;
    if (rail.hasPointerCapture(drag.id)) rail.releasePointerCapture(drag.id);
    rail.classList.remove('dragging');
    drag = null;
  }
  rail.addEventListener('pointerup', endDrag);
  rail.addEventListener('pointercancel', endDrag);
  rail.addEventListener('pointerleave', () => { if (drag && !drag.moved) drag = null; });
  new ResizeObserver(updateControls).observe(rail);
  updateControls();
}

function setDialogReferenceVisible(visible) {
  const details = document.querySelector('#dialog-details');
  document.querySelector('#dialog-reference-button').hidden = !visible;
  details.querySelector(':scope > .eyebrow').hidden = !visible;
  details.classList.toggle('no-reference', !visible);
  details.hidden = !visible && !modalItem?.prompt;
  document.querySelector('.dialog-body').classList.toggle('no-details', details.hidden);
}

function selectVideo(item, {play = false} = {}) {
  modalItem = item;
  player.pause();
  player.src = item.src;
  player.poster = item.poster;
  player.muted = false;
  document.querySelector('#dialog-category').textContent = 'DOFIAVATAR / ' + categoryNames[item.category].toUpperCase();
  const ref = document.querySelector('#dialog-reference');
  const referenceButton = document.querySelector('#dialog-reference-button');
  referenceButton.dataset.reference = item.id;
  setDialogReferenceVisible(false);
  ref.onload = () => {
    if (modalItem === item) setDialogReferenceVisible(true);
  };
  ref.onerror = () => {
    if (modalItem === item) setDialogReferenceVisible(false);
  };
  if (item.reference) ref.src = item.reference;
  else ref.removeAttribute('src');
  const prompt = document.querySelector('#dialog-prompt');
  prompt.hidden = !item.prompt;
  document.querySelector('#dialog-prompt-text').textContent = item.prompt || '';
  document.querySelector('#dialog-original').textContent = item.promptOriginal || '';
  prompt.querySelector('details').hidden = !item.promptOriginal || item.promptOriginal === item.prompt;
  prompt.querySelector('details').open = false;
  const siblings = media.filter(m => m.category === item.category);
  document.querySelector('#dialog-position').textContent = (siblings.indexOf(item) + 1) + ' / ' + siblings.length;
  if (!dialog.open) dialog.showModal();
  document.body.style.overflow = 'hidden';
  if (play) player.play().catch(() => {});
}
document.addEventListener('click', event => {
  if (Date.now() < suppressClickUntil) return;
  const reference = event.target.closest('[data-reference]');
  if (reference) {
    const item = media.find(m => m.id === reference.dataset.reference);
    if (item?.reference) openReference(item);
    return;
  }
  const trigger = event.target.closest('[data-play]');
  if (!trigger || Date.now() < suppressClickUntil) return;
  const item = media.find(m => m.id === trigger.dataset.play);
  if (item) selectVideo(item, {play:true});
});
function adjacentVideo(direction) {
  if (!modalItem) return;
  const siblings = media.filter(m => m.category === modalItem.category);
  const next = (siblings.indexOf(modalItem) + direction + siblings.length) % siblings.length;
  selectVideo(siblings[next]);
}
document.querySelector('#dialog-prev').addEventListener('click', () => adjacentVideo(-1));
document.querySelector('#dialog-next').addEventListener('click', () => adjacentVideo(1));
document.querySelector('#dialog-close').addEventListener('click', () => dialog.close());
function closeOnBackdrop(viewer) {
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const rect = viewer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
  });
}
closeOnBackdrop(dialog);
closeOnBackdrop(referenceDialog);
let referenceRequest = 0;
async function openReference(item) {
  const request = ++referenceRequest;
  const image = document.querySelector('#reference-full');
  image.src = item.reference;
  try { await image.decode(); } catch { return; }
  if (request !== referenceRequest || referenceDialog.open) return;
  image.alt = 'Reference image for ' + videoLabel(item);
  document.querySelector('#reference-category').textContent = categoryNames[item.category].toUpperCase() + ' / INPUT';
  resumePlayerAfterReference = dialog.open && !player.paused;
  player.pause();
  referenceDialog.showModal();
  document.body.style.overflow = 'hidden';
}
document.querySelector('#reference-close').addEventListener('click', () => referenceDialog.close());
referenceDialog.addEventListener('close', () => {
  document.body.style.overflow = dialog.open ? 'hidden' : '';
  if (resumePlayerAfterReference && dialog.open && !document.hidden) player.play().catch(() => {});
  resumePlayerAfterReference = false;
});
dialog.addEventListener('close', () => {
  player.pause(); player.removeAttribute('src'); player.load();
  document.body.style.overflow = referenceDialog.open ? 'hidden' : '';
  modalItem = null;
});
const sections = [...document.querySelectorAll('.showcase')];
let scrollTick = false;
function updateChapter() {
  scrollTick = false;
  let current = sections[0];
  for (const section of sections) if (section.getBoundingClientRect().top <= innerHeight * .4) current = section;
  document.querySelectorAll('.chapter-nav a').forEach(link => {
    const active = link.hash === '#' + current.id;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
addEventListener('scroll', () => { if (!scrollTick) { scrollTick = true; requestAnimationFrame(updateChapter); } }, {passive:true});
updateChapter();
const citeToggle = document.querySelector('#citation-toggle');
citeToggle.addEventListener('click', () => {
  const citation = document.querySelector('#citation');
  citation.hidden = !citation.hidden;
  citeToggle.setAttribute('aria-expanded', String(!citation.hidden));
  citeToggle.querySelector('span').textContent = citation.hidden ? '＋' : '−';
});
document.querySelector('#copy-citation').addEventListener('click', async () => {
  const text = document.querySelector('#citation-text');
  const status = document.querySelector('#copy-status');
  try { await navigator.clipboard.writeText(text.textContent); status.textContent = 'Citation copied.'; }
  catch {
    const range = document.createRange(); range.selectNodeContents(text);
    const selection = getSelection(); selection.removeAllRanges(); selection.addRange(range);
    status.textContent = 'Citation selected. Press Ctrl+C or ⌘C to copy.';
  }
});
