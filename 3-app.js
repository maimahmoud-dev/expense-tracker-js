// The part that touches the page (DOM) and localStorage.
const STORAGE_KEY = "expenseEntries";
let entries = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

const form = document.getElementById("form");
const listEl = document.getElementById("list");
const emptyEl = document.getElementById("empty");

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

function money(n) {
  return n.toFixed(2);
}

function render() {
  const t = totals(entries);
  document.getElementById("income").textContent = money(t.income);
  document.getElementById("expenses").textContent = money(t.expenses);
  document.getElementById("balance").textContent = money(t.balance);

  listEl.innerHTML = "";
  entries.forEach((entry) => {
    const li = document.createElement("li");
    li.className = entry.type;
    const text = document.createElement("span");
    text.textContent = entry.title + ": " + money(entry.amount); // textContent keeps user text safe
    const del = document.createElement("button");
    del.textContent = "Delete";
    del.addEventListener("click", () => {
      entries = removeEntry(entries, entry.id);
      save();
      render();
    });
    li.append(text, del);
    listEl.appendChild(li);
  });
  emptyEl.hidden = entries.length > 0;
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading
  const title = document.getElementById("title").value;
  const amount = parseFloat(document.getElementById("amount").value);
  const type = document.getElementById("type").value;

  const error = validateEntry(title, amount, type);
  if (error) {
    alert(error);
    return;
  }
  entries.push({ id: Date.now(), title: title.trim(), amount, type });
  save();
  form.reset();
  render();
});

render();
