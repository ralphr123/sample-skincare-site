const cart = document.querySelector('#cart');
const add = document.querySelector('.add');
const bag = () => JSON.parse(sessionStorage.getItem('bag') || '[]');

function update() {
  cart.textContent = 'Bag (' + bag().length + ')';
}

window.addEventListener('pageshow', update);
cart.onclick = () => {
  const items = bag();
  if (!items.length) return alert('Your bag is empty.');
  if (confirm(items.join('\n') + '\n\nEmpty your bag?')) {
    sessionStorage.removeItem('bag');
    update();
  }
};

if (add) add.onclick = () => {
  const items = bag();
  items.push(document.querySelector('h1').textContent);
  sessionStorage.setItem('bag', JSON.stringify(items));
  update();
  add.textContent = 'Added ✓';
  setTimeout(() => add.textContent = 'Add to bag', 1200);
};
