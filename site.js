const filters = document.querySelector('.filters');
const items = [...document.querySelectorAll('[data-kind]')];
for (const filter of filters.children) {
  const type = filter.dataset.type;
  filter.querySelector('span').textContent = items.filter(item => type === 'all' || item.dataset.kind === type).length;
}
filters.hidden = false;
filters.addEventListener('click', event => {
  const selected = event.target.closest('[data-type]');
  if (!selected) return;
  const type = selected.dataset.type;
  for (const filter of filters.children) filter.setAttribute('aria-pressed', filter === selected);
  for (const item of items) item.hidden = type !== 'all' && item.dataset.kind !== type;
  document.querySelector('#count').textContent = items.filter(item => !item.hidden).length + ' works shown';
});

const links = [...document.querySelectorAll('nav a')];
function updateNav() {
  let active = links[0];
  for (const link of links) {
    if (document.querySelector(link.hash).getBoundingClientRect().top <= innerHeight * 0.36) active = link;
  }
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3) active = links.at(-1);
  for (const link of links) {
    if (link === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
addEventListener('scroll', updateNav, {passive:true});
addEventListener('resize', updateNav);
updateNav();

const button = document.querySelector('#copy-button');
const feedback = document.querySelector('#feedback');
let timeout;
if (navigator.clipboard) button.hidden = false;
button.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(document.querySelector('.email a').textContent.trim());
    feedback.textContent = 'Email copied';
  } catch {
    feedback.textContent = 'Select the address to copy it manually';
  }
  clearTimeout(timeout);
  timeout = setTimeout(() => { feedback.textContent = ''; }, 3200);
});

const taskSwitch = document.querySelector('.switch');
const resultRows = Array.from(document.querySelectorAll('.score'));
taskSwitch.hidden = false;
taskSwitch.addEventListener('click', event => {
  const control = event.target.closest('[data-level]');
  if (!control) return;
  const task = control.dataset.level;
  const max = Math.max(...resultRows.map(row => Number(row.dataset[task])));
  for (const button of taskSwitch.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', control === button);
  }
  for (const row of resultRows) {
    const result = row.dataset[task];
    row.querySelector('b').textContent = result;
    row.querySelector('i').style.width = (100 * Number(result)) + '%';
    row.classList.toggle('best', Number(result) === max);
  }
  const sentence = task === 'sentence';
  document.querySelector('.scores').setAttribute('aria-label',
    sentence ? 'Sentence-level F1 scores' : 'Article-level F1 scores');
  document.getElementById('takeaway').textContent = sentence
    ? 'Of these three models, PubMedBERT scored highest at locating individual sentences.'
    : 'Of these three models, BioLinkBERT-Large scored highest at checking whole articles for required details.';
});
