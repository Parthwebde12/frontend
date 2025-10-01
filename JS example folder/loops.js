// For loop
for (let i = 1; i <= 5; i++) {
  console.log("For loop:", i);
}

// While loop
let j = 1;
while (j <= 5) {
  console.log("While loop:", j);
  j++;
}

// Do-while
let k = 1;
do {
  console.log("Do-while:", k);
  k++;
} while (k <= 5);

// For-of (arrays)
let arr = ["A", "B", "C"];
for (let val of arr) {
  console.log("For-of:", val);
}

// For-in (objects)
let person = { name: "Alice", age: 20 };
for (let key in person) {
  console.log(key, ":", person[key]);
}
