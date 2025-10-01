const output = document.getElementById("output");

// ================= Synchronous vs Asynchronous =================
document.getElementById("syncBtn").addEventListener("click", () => {
  output.textContent = "";
  output.textContent += "Synchronous Demo Start\n";
  for (let i = 1; i <= 3; i++) {
    output.textContent += `Sync loop ${i}\n`;
  }
  output.textContent += "Synchronous Demo End\n";
});

document.getElementById("asyncBtn").addEventListener("click", () => {
  output.textContent = "";
  output.textContent += "Asynchronous Demo Start\n";
  setTimeout(() => output.textContent += "Async operation done\n", 1000);
  output.textContent += "Asynchronous Demo End\n";
});

// ================= AJAX (XMLHttpRequest) =================
document.getElementById("ajaxBtn").addEventListener("click", () => {
  output.textContent = "AJAX Demo:\n";
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "https://jsonplaceholder.typicode.com/posts/1");
  xhr.onload = function () {
    if (xhr.status === 200) {
      const data = JSON.parse(xhr.responseText);
      output.textContent += JSON.stringify(data, null, 2);
    } else {
      output.textContent += "Error fetching data";
    }
  };
  xhr.send();
});

// ================= Fetch API =================
document.getElementById("fetchBtn").addEventListener("click", () => {
  output.textContent = "Fetch API Demo:\n";
  fetch("https://jsonplaceholder.typicode.com/posts/2")
    .then(response => response.json())
    .then(data => output.textContent += JSON.stringify(data, null, 2))
    .catch(err => output.textContent += "Error: " + err);
});

// ================= Promises =================
document.getElementById("promiseBtn").addEventListener("click", () => {
  output.textContent = "Promise Demo:\n";

  function myPromise(success = true) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (success) resolve("Promise resolved!");
        else reject("Promise rejected!");
      }, 1000);
    });
  }

  myPromise()
    .then(msg => output.textContent += msg)
    .catch(err => output.textContent += err);
});

// ================= Async / Await =================
document.getElementById("asyncAwaitBtn").addEventListener("click", async () => {
  output.textContent = "Async/Await Demo:\n";

  async function fetchData() {
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts/3");
      const data = await response.json();
      output.textContent += JSON.stringify(data, null, 2);
    } catch (err) {
      output.textContent += "Error: " + err;
    }
  }

  await fetchData();
});

// ====================== REGEX ======================

// Simple test
let pattern = /hello/;
console.log(pattern.test("hello world")); // true

// Metacharacters
let start = /^Hello/;
let end = /world$/;

// Character Sets
let vowels = /[aeiou]/;
let notDigits = /[^0-9]/;
let letters = /[a-zA-Z]/;

// Quantifiers
let zeroOrMore = /a*/;
let oneOrMore = /a+/;
let optional = /colou?r/;
let exact = /a{2,4}/;

// Shorthand
let digit = /\d/;
let nonDigit = /\D/;
let word = /\w/;
let nonWord = /\W/;
let space = /\s/;
let nonSpace = /\S/;

// Groups & Capturing
let group = /(ab)+/;
let backref = /(\w)\1/;

// Boundaries
let wordBoundary = /\bcat\b/;

// Lookahead & Lookbehind
let positiveLookahead = /Hello(?= World)/;
let negativeLookahead = /Hello(?! World)/;
let positiveLookbehind = /(?<=Hello )World/;
let negativeLookbehind = /(?<!Hello )World/;

// Flags
let flags = /hello/gi;

// Examples
let emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
let phonePattern = /^\d{10}$/;
let urlPattern = /^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/[\w-]*)*$/;

// Replace / Split / Match
let text = "Hello world";
text = text.replace(/world/, "JS"); // Hello JS
let csv = "a,b,c,d".split(/,/);     // ["a","b","c","d"]
let digitsText = "There are 123 apples".match(/\d+/g); // ["123"]
