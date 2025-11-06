const form = document.getElementById('farm-form');
const itemList = document.getElementById('item-list');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const quantity = document.getElementById('quantity').value.trim();
  const category = document.getElementById('category').value;

  if(name && quantity && category) {
    const li = document.createElement('li');
    li.textContent = `${name} - ${quantity} pcs (${category})`;
    itemList.appendChild(li);

    form.reset(); // clear form
  } else {
    alert('Please fill in all fields!');
  }
});
