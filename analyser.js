const fs = require('fs');
const _ = require('lodash');
console.log('Expense Analyser Started');

console.time('sync read');

const text = fs.readFileSync('expenses.txt', 'utf8');

console.timeEnd('sync read');

const parseExpenses = (text) => {
  return text.trim().split('\n').map((line) => {
    const parts = line.trim().split(',');

    return {
      category: parts[0],
      amount: Number(parts[1])
    };
  });
};

const expenses = parseExpenses(text);

console.log('First expense:', expenses[0]);

const totalSpent = expenses.reduce((total, e) => {
  return total + e.amount;
}, 0);

console.log('Total spent:', totalSpent);

const bigExpenses = expenses.filter((e) => {
  return e.amount > 500;
});

console.log('Big expenses:', bigExpenses);

const withFee = expenses.map((e) => {
  return {
    ...e,
    amount: e.amount + 50
  };
});

console.log('Expenses with fee:', withFee);

console.log('Original first expense:', expenses[0]);

const totalsByCategory = {};

for (const e of expenses) {

  if (totalsByCategory[e.category] === undefined) {
    totalsByCategory[e.category] = 0;
  }

  totalsByCategory[e.category] += e.amount;

}

console.log('Totals by category:', totalsByCategory);


function budgetNote(category) {

  switch (category) {

    case 'food':
      return 'Daily need';

    case 'travel':
      return 'Commute';

    case 'books':
      return 'Study';

    default:
      return 'Other';

  }

}

const categories = ['food', 'travel', 'books', 'entertainment'];


categories.forEach((category) => {

  const total = totalsByCategory[category];

  const status = total > 1500 ? 'OVER 1500' : 'OK';

  console.log(
    `${category} (${budgetNote(category)}): Rs ${total} - ${status}`
  );

});



function createBudgetTracker(limit) {

  let spent = 0;

  return function spend(amount) {

    spent += amount;

    if (spent <= limit) {

      return `Remaining: ${limit - spent}`;

    } else {

      return `Over budget by ${spent - limit}`;

    }

  };

}

// Create tracker with budget of Rs 1000

const tracker = createBudgetTracker(1000);

console.log(tracker(300));
console.log(tracker(500));
console.log(tracker(400));



console.log('Async read started');

fs.readFile('expenses.txt', 'utf8', (err, data) => {

  if (err) {
    console.log(err);
    return;
  }

  console.log('Async read finished');

});


for (let i = 0; i < 1000000; i++) {

}

console.log('Loop finished');

