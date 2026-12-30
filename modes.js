'use strict';
(() => {
  const section = document.querySelector('#modes');
  if (!section) return;
  const control = document.querySelector('#workflow-control');
  const label = document.querySelector('#workflow-control-label');
  const announcement = document.querySelector('#workflow-announcement');
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const tracks = {};
  let phase = motionPreference.matches ? 0 : 3;
  let started = false;
  let finished = false;
  let timer = null;

  for (const track of section.querySelectorAll('[data-workflow-track]')) {
    const key = track.dataset.workflowTrack;
    tracks[key] = [];
    for (let i = 0; i < 4; i++) {
      const cell = document.createElement('span');
      cell.className = 'flow-cell';
      cell.setAttribute('aria-hidden', 'true');
      if (key.endsWith('audio')) {
        for (let bar = 0; bar < 7; bar++) {
          const line = document.createElement('i');
          line.style.setProperty('--wave-height', (7 + ((i * 11 + bar * 7) % 20)) + 'px');
          cell.append(line);
        }
      } else if (key === 'offline-generate') {
        cell.classList.add('denoise-cell');
        cell.textContent = i + 1;
      } else cell.classList.add(key.endsWith('generate') ? 'generate-cell' : 'play-cell');
      track.append(cell);
      tracks[key].push(cell);
    }
  }

  function state(cell, available, current) {
    cell.classList.toggle('complete', available);
    cell.classList.toggle('current', current);
  }
  function render() {
    section.dataset.phase = String(phase);
    section.dataset.running = String(timer !== null);
    for (let i = 0; i < 4; i++) {
      state(tracks['stream-audio'][i], phase >= i, phase === i);
      state(tracks['stream-generate'][i], phase >= i + 1, phase === i + 1);
      state(tracks['stream-play'][i], phase >= i + 2, phase === i + 2);
      state(tracks['offline-audio'][i], true, false);
      state(tracks['offline-generate'][i], phase >= i + 1, phase === i + 1);
      state(tracks['offline-play'][i], phase >= 5, phase === 5);
    }
    document.querySelector('#streaming-state').textContent = phase === 0 ? 'Receiving audio' : phase === 1 ? 'Generating first chunk' : phase < 6 ? 'Playing while generating' : 'Continuous output';
    document.querySelector('#offline-state').textContent = phase === 0 ? 'Full input received' : phase < 5 ? 'Denoising · step ' + phase + ' of 4' : 'Full video ready';
    label.textContent = motionPreference.matches ? (finished ? 'Restart workflow' : 'Next stage') : timer ? 'Pause workflow' : finished ? 'Replay workflow' : started ? 'Resume workflow' : 'Play workflow';
    control.firstElementChild.textContent = timer ? 'Ⅱ' : '▶';
  }
  function pause() {
    if (timer === null) return;
    clearInterval(timer);
    timer = null;
    render();
  }
  function advance() {
    phase = Math.min(6, phase + 1);
    if (phase === 6) {
      finished = true;
      pause();
      announcement.textContent = 'Workflow illustration complete. Streaming overlaps generation and playback; offline playback starts after generation finishes.';
    }
    render();
  }
  control.addEventListener('click', () => {
    if (timer !== null) {
      pause();
      announcement.textContent = 'Workflow illustration paused.';
      return;
    }
    if (motionPreference.matches) {
      if (finished) { phase = 0; finished = false; }
      else advance();
      started = true;
    } else {
      if (!started || finished) { phase = 0; finished = false; started = true; }
      timer = setInterval(advance, 1100);
    }
    announcement.textContent = motionPreference.matches ? 'Workflow stage ' + (phase + 1) + ' of 7.' : 'Playing a schematic workflow illustration.';
    render();
  });
  motionPreference.addEventListener('change', () => { pause(); render(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) pause();
  }, {threshold:0}).observe(section);
  const modalObserver = new MutationObserver(() => {
    if (document.querySelector('dialog[open]')) pause();
  });
  document.querySelectorAll('dialog').forEach(modal => modalObserver.observe(modal, {attributes:true, attributeFilter:['open']}));
  render();
})();
