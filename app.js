var budget = 0;
var items = [];
var editIndex = null;

function setBudget() {
  var val = parseFloat(document.getElementById('budgetInput').value);
  if (!val || val <= 0) { alert('Enter valid budget!'); return; }
  budget = val;
  document.getElementById('budgetInput').value = '';
  updateSummary();
}

function addItem() {
  var name = document.getElementById('itemName').value.trim();
  var cost = parseFloat(document.getElementById('itemCost').value);
  if (!name) { alert('Enter product title!'); return; }
  if (!cost || cost <= 0) { alert('Enter valid cost!'); return; }
  if (budget === 0) { alert('Set budget first!'); return; }
  items.push({ name: name, cost: cost });
  document.getElementById('itemName').value = '';
  document.getElementById('itemCost').value = '';
  showList();
  updateSummary();
}

function deleteItem(i) {
  items.splice(i, 1);
  showList();
  updateSummary();
}

function openEdit(i) {
  editIndex = i;
  document.getElementById('editName').value = items[i].name;
  document.getElementById('editCost').value = items[i].cost;
  document.getElementById('modalBg').classList.add('active');
}

function closeModal() {
  document.getElementById('modalBg').classList.remove('active');
  editIndex = null;
}

function saveEdit() {
  var name = document.getElementById('editName').value.trim();
  var cost = parseFloat(document.getElementById('editCost').value);
  if (!name || !cost || cost <= 0) { alert('Fill fields correctly!'); return; }
  items[editIndex].name = name;
  items[editIndex].cost = cost;
  closeModal();
  showList();
  updateSummary();
}

function updateSummary() {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total += items[i].cost;
  }
  var balance = budget - total;
  document.getElementById('totalBudget').textContent = budget;
  document.getElementById('totalExpense').textContent = total;
  document.getElementById('totalBalance').textContent = balance;
}

function showList() {
  var ul = document.getElementById('expenseList');
  var msg = document.getElementById('emptyMsg');
  ul.innerHTML = '';
  if (items.length === 0) { msg.style.display = 'block'; return; }
  msg.style.display = 'none';
  for (var i = 0; i < items.length; i++) {
    var li = document.createElement('li');
    li.innerHTML =
      '<div class="bar"></div>' +
      '<span class="item-name">' + items[i].name + '</span>' +
      '<span class="item-cost">' + items[i].cost + '</span>' +
      '<button class="edit-btn" onclick="openEdit(' + i + ')"><i class="fa-regular fa-pen-to-square"></i></button>' +
      '<button class="delete-btn" onclick="deleteItem(' + i + ')"><i class="fa-regular fa-trash-can"></i></button>';
    ul.appendChild(li);
  }
}

document.getElementById('modalBg').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});