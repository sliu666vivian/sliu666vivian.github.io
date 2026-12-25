const filters = document.querySelector('.filters');
const items = [...document.querySelectorAll('[data-kind]')];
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
