// The headline works like the app: Tab takes the next grey word, Option-Tab takes them all.
{
  const lines = [
    ['Start a sentence', 'and your Mac will finish it.'],
    ['Take a screenshot', 'and draw on it before you send it.'],
    ['Say it out loud', 'and it types for you.'],
    ['Try it for 30 days', 'and keep it for £14.99.'],
  ];
  const el = (id) => document.getElementById(id);
  const heading = el('line'), typed = el('typed'), last = el('last'), ghost = el('ghost'), hint = el('hint'), next = el('next');
  let line = 0, taken = 0, clicked = false;

  const draw = (accepted) => {
    const [start, finish] = lines[line];
    const rest = finish.split(' ');
    const words = [...start.split(' '), ...rest.slice(0, taken)];
    last.textContent = words.pop();
    typed.textContent = words.join(' ') + ' ';
    ghost.textContent = taken < rest.length ? ' ' + rest.slice(taken).join(' ') : '';
    heading.setAttribute('aria-label', `${start} ${finish}`);
    const done = taken >= rest.length;
    hint.textContent = done ? 'Press again for the next one.' : clicked ? 'Your own Tab key works now, too.' : 'Press to take the next word.';
    next.setAttribute('aria-label', done ? 'Tab, show the next sentence' : 'Tab, take the next word');
    last.classList.remove('lit');
    if (accepted) { void last.offsetWidth; last.classList.add('lit'); }
  };
  const take = (count) => {
    const total = lines[line][1].split(' ').length;
    if (taken >= total) { line = (line + 1) % lines.length; taken = 0; draw(false); return; }
    taken = Math.min(total, taken + count);
    draw(true);
  };
  next.addEventListener('click', (event) => { if (event.detail > 0) clicked = true; next.focus(); take(1); });
  el('all').addEventListener('click', () => take(Infinity));
  // The real Tab key joins in only after a click on the drawn one, and only until the sentence is
  // finished, so people who move around the page with Tab are never held here.
  next.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab' || event.shiftKey || !clicked) return;
    if (taken >= lines[line][1].split(' ').length) { clicked = false; return; }
    event.preventDefault();
    take(event.altKey ? Infinity : 1);
  });
  next.addEventListener('blur', () => { clicked = false; });
  el('keys').hidden = false;
}
