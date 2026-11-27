import type { Game } from '../content/catalogue';

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (char) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        char
      ]!,
  );

export function renderPrototype(game: Game) {
  const preview = game.prototype;
  if (!preview) throw new Error('Prototype configuration missing');
  const title = escapeHtml(game.title);
  const script = `
const form = document.querySelector('form');
const status = document.querySelector('[role=status]');
const target = ${JSON.stringify(preview.target)};
form.addEventListener('submit', event => {
  event.preventDefault();
  const answer = Array.from(form.querySelectorAll('select'), field => field.selectedIndex);
  const correct = answer.filter((value,index) => value === target[index]).length;
  status.textContent = correct === target.length
    ? 'Solved. You matched every clue.'
    : correct + ' of ' + target.length + ' correct. Check the clues and try again.';
});
form.addEventListener('reset', () => { status.textContent = ''; });
`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · Mini prototype</title>
<style>
:root{color-scheme:light dark;font:1.05rem/1.55 system-ui;--surface:#e7ede5;--ink:#24392f}body{margin:0;padding:1.5rem;max-width:44rem;margin-inline:auto}h1{font:clamp(2.4rem,7vw,4rem)/1.05 Georgia,serif}li{margin-bottom:.65rem}form{padding:1.4rem;border-radius:1.5rem;background:var(--surface);color:var(--ink)}label{display:grid;grid-template-columns:1fr 1fr;gap:1rem;align-items:center;margin-bottom:1rem}button,select{font:inherit;padding:.65rem;border:1px solid;border-radius:.8rem}button{cursor:pointer;margin:.35rem .35rem 0 0}:focus-visible{outline:3px solid #a65e3c;outline-offset:3px}@media(prefers-color-scheme:dark){:root{--surface:#243531;--ink:#f5f2e8}}
</style></head><body><main><p>White Pen Studios · Offline mini prototype</p><h1>${title}</h1><p>${escapeHtml(preview.instructions)}</p><h2>Clues</h2><ul>${preview.clues.map((c) => '<li>' + escapeHtml(c) + '</li>').join('')}</ul>
<form>${preview.slots.map((slot) => '<label>' + escapeHtml(slot) + '<select required><option value="">Choose</option>' + preview.options.map((value) => '<option>' + escapeHtml(value) + '</option>').join('') + '</select></label>').join('')}
<button>Check solution</button><button type="reset">Reset</button><p role="status"></p></form><noscript>Enable JavaScript to check your solution.</noscript></main><script>${script}</script></body></html>`;
}
