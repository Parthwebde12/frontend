// Template literals
let user = "Parth";
console.log(`Hello, ${user}!`);

// Spread operator
let arr1 = [1, 2, 3];
let arr2 = [...arr1, 4, 5];
console.log(arr2);

// Rest parameter
function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log("Sum:", sum(1, 2, 3, 4, 5));

// Promises
let promise = new Promise((resolve, reject) => {
  let success = true;
  if (success) resolve("Task completed!");
  else reject("Task failed!");
});
promise.then(msg => console.log(msg)).catch(err => console.log(err));

// Async/Await
async function fetchData() {
  return "Data loaded";
}
fetchData().then(data => console.log(data));
