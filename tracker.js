// Pure logic, no HTML. An entry looks like: { id, title, amount, type }
// type is "income" or "expense". amount is always a positive number.

function totals(entries) {
  let income = 0;
  let expenses = 0;
  for (const entry of entries) {
    if (entry.type === "income") income += entry.amount;
    else expenses += entry.amount;
  }
  return { income, expenses, balance: income - expenses };
}

function validateEntry(title, amount, type) {
  if (typeof title !== "string" || title.trim() === "") return "Title is required.";
  if (!Number.isFinite(amount) || amount <= 0) return "Amount must be greater than 0.";
  if (type !== "income" && type !== "expense") return "Type must be income or expense.";
  return "";
}

function removeEntry(entries, id) {
  return entries.filter((entry) => entry.id !== id);
}

if (typeof module !== "undefined") module.exports = { totals, validateEntry, removeEntry };
