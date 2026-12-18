export function selectExpenses(items, category) {
  if (category === "Të gjitha") {
    return items.filter((item) => true);
  }
  return items.filter((item) => item.category === category);
}

export function sumExpenses(shown) {
  let sum = 0;
  for (const item of shown) {
    sum += item.amount;
  }
  return sum;
}

export function isOver(total, budget) {
  return total > budget;
}