const test = require("node:test");
const assert = require("node:assert/strict");
const getMonthName = require("./Quiz");

test("returns the correct month names", () => {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  months.forEach((name, index) => {
    assert.equal(getMonthName(index + 1), name);
  });
});

test("returns Invalid Month for values outside 1 through 12", () => {
  assert.equal(getMonthName(0), "Invalid Month");
  assert.equal(getMonthName(13), "Invalid Month");
  assert.equal(getMonthName(-1), "Invalid Month");
});
