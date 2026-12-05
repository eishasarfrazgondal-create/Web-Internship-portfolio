const inputs = ["12", "30", "8"];
function average(values) {
  let sum = 0;
  for (const v of values) {
    sum += v;
  }
  return sum / values.length;
}
console.log(average(inputs)); 