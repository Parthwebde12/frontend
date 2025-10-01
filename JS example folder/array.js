let fruits = ["apple", "banana", "mango"];

// Basic operations
fruits.push("orange");
console.log("Push:", fruits);
fruits.pop();
console.log("Pop:", fruits);

// Array methods
console.log("Length:", fruits.length);
console.log("Join:", fruits.join(" - "));
console.log("Slice:", fruits.slice(0, 2));

// Higher-order functions
let nums = [1, 2, 3, 4, 5];
let squares = nums.map(n => n * n);
console.log("Squares:", squares);

let evens = nums.filter(n => n % 2 === 0);
console.log("Evens:", evens);

let sum = nums.reduce((acc, n) => acc + n, 0);
console.log("Sum:", sum);
