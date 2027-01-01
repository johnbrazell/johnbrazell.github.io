/* Start the trailer muted; the original YouTube link works without JavaScript. */
const trailerShell = document.querySelector('[data-trailer]');
if (trailerShell) {
  const source = new URL(`https://www.youtube-nocookie.com/embed/${trailerShell.dataset.trailer}`);
  source.search = new URLSearchParams({autoplay: '1', mute: '1', playsinline: '1', rel: '0'});
  // file:// previews cannot supply an HTTP referrer. Never substitute a fake origin.
  if (location.protocol === 'https:' || location.protocol === 'http:') {
    source.searchParams.set('origin', location.origin);
  }
  const frame = document.createElement('iframe');
  frame.src = source.href;
  frame.title = 'Pull It Together reveal trailer';
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; web-share';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  trailerShell.replaceChildren(frame);
}

/* GIF replacements play independently, with native pause and sound controls. */
document.querySelectorAll('video[autoplay]').forEach((video) => {
  video.muted = true;
  // Browser preferences may block autoplay; manual controls remain available.
  video.play().catch(() => {});
});

// Browser adaptation of the lab's one-dimensional projected descent example.
const lesson = document.querySelector('.descent');
if (lesson) {
  const get = id => lesson.querySelector('#' + id);
  const rate = get('rate');
  const limit = get('limit');
  let x = 3;
  const point = value => [200 + 50 * value, 180 - 16 * value * value];

  function update(step) {
    const previous = x;
    const proposed = step ? x - Number(rate.value) * 2 * x : x;
    x = limit.checked ? Math.max(1, proposed) : proposed;
    const projected = proposed !== x;
    get('boundary').style.display = limit.checked ? '' : 'none';
    get('proposal').style.display = projected ? '' : 'none';
    for (const [id, value] of [['accepted', x], ['proposal', proposed]]) {
      const [cx, cy] = point(value);
      get(id).setAttribute('cx', cx);
      get(id).setAttribute('cy', cy);
    }
    get('step-line').setAttribute('d', 'M' + point(previous) + ' L' + point(proposed) + ' L' + point(x));
    get('position').value = (projected ? 'Proposed ' + proposed.toFixed(2) + ' | ' : '') +
      'x = ' + x.toFixed(2) + ' | Loss = ' + (x * x).toFixed(2);
    get('rate-value').value = Number(rate.value).toFixed(2);
  }

  get('step').addEventListener('click', () => update(true));
  get('restart').addEventListener('click', () => {
    x = 3;
    rate.value = '0.40';
    limit.checked = true;
    update(false);
  });
  limit.addEventListener('change', () => update(false));
  rate.addEventListener('input', () => update(false));
  update(false);
  lesson.hidden = false;
}
