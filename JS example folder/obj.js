let person = {
  name: "John",
  age: 25,
  greet: function() {
    console.log("Hello, my name is " + this.name);
  }
};

console.log(person.name);
console.log(person["age"]);
person.greet();

// Adding property
person.country = "India";
console.log(person);

// Object destructuring
let { name, age } = person;
console.log("Destructured:", name, age);
