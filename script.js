const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('mainNav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
const search = document.getElementById('searchInput');
const cards = [...document.querySelectorAll('.article-card')];
const empty = document.getElementById('noResults');
search.addEventListener('input', () => {
  const q = search.value.trim().toLowerCase();
  let shown = 0;
  cards.forEach(card => {
    const match = (card.dataset.search + ' ' + card.innerText).toLowerCase().includes(q);
    card.hidden = !match;
    if (match) shown++;
  });
  empty.hidden = shown !== 0;
});
