const assert = require("assert");
const { totals, validateEntry, removeEntry } = require("./tracker.js");

const entries = [
  { id: 1, title: "Salary", amount: 1000, type: "income" },
  { id: 2, title: "Food", amount: 250.5, type: "expense" },
  { id: 3, title: "Bus", amount: 49.5, type: "expense" },
];
assert.deepStrictEqual(totals(entries), { income: 1000, expenses: 300, balance: 700 });
assert.deepStrictEqual(totals([]), { income: 0, expenses: 0, balance: 0 });

assert.strictEqual(validateEntry("Food", 10, "expense"), "");
assert.notStrictEqual(validateEntry("  ", 10, "expense"), "");
assert.notStrictEqual(validateEntry("Food", 0, "expense"), "");
assert.notStrictEqual(validateEntry("Food", NaN, "expense"), "");
assert.notStrictEqual(validateEntry("Food", 5, "gift"), "");

assert.strictEqual(removeEntry(entries, 2).length, 2);
assert.strictEqual(removeEntry(entries, 99).length, 3);
console.log("All tests passed");
