// Simple function
function greet(name) {
  return "Hello, " + name;
}
console.log(greet("Parth"));

// Function expression
const add = function(x, y) {
  return x + y;
};
console.log("Sum:", add(5, 10));

// Arrow function
const square = n => n * n;
console.log("Square:", square(6));

// Default parameters
function multiply(a, b = 2) {
  return a * b;
}
console.log("Multiply:", multiply(5));
