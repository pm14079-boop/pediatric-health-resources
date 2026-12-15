const input = document.querySelector('#filter');
const cards = [...document.querySelectorAll('.card')];
const empty = document.querySelector('#empty');

input.addEventListener('input', () => {
  const term = input.value.trim().toLocaleLowerCase('es');
  let visible = 0;
  for (const card of cards) {
    const text = `${card.innerText} ${card.dataset.keywords || ''}`.toLocaleLowerCase('es');
    const match = text.includes(term);
    card.hidden = !match;
    if (match) visible++;
  }
  empty.hidden = visible !== 0;
});
