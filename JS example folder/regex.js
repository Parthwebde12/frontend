// ====================== Regex Basics ======================

// Simple test
let pattern = /hello/;
console.log(pattern.test("hello world")); // true
console.log(pattern.test("hi there"));    // false

// ====================== Metacharacters ======================
// . ^ $ * + ? \ | ( )

// Any character except newline
let anyChar = /h.llo/;
console.log(anyChar.test("hello")); // true
console.log(anyChar.test("hallo")); // true

// Start ^ and End $
let start = /^Hello/;
console.log(start.test("Hello world")); // true
console.log(start.test("world Hello")); // false

let end = /world$/;
console.log(end.test("Hello world")); // true
console.log(end.test("world Hello")); // false

// ====================== Character Sets ======================
let vowels = /[aeiou]/;
console.log(vowels.test("apple")); // true
console.log(vowels.test("sky"));   // false

// Negation
let notDigits = /[^0-9]/;
console.log(notDigits.test("abc")); // true
console.log(notDigits.test("123")); // false

// Ranges
let letters = /[a-zA-Z]/;
console.log(letters.test("Hello")); // true

// ====================== Quantifiers ======================
// * -> 0 or more, + -> 1 or more, ? -> 0 or 1, {n,m} -> range
let zeroOrMore = /a*/; 
console.log(zeroOrMore.test("aaaa")); // true

let oneOrMore = /a+/;
console.log(oneOrMore.test(""));      // false
console.log(oneOrMore.test("aa"));    // true

let optional = /colou?r/; // matches color or colour
console.log(optional.test("color"));  // true
console.log(optional.test("colour")); // true

let exact = /a{2,4}/; // 2 to 4 'a's
console.log(exact.test("a"));       // false
console.log(exact.test("aa"));      // true
console.log(exact.test("aaa"));     // true
console.log(exact.test("aaaaa"));   // true (matches first 4)

// ====================== Shorthand Character Classes ======================
let digit = /\d/;  // any digit
let nonDigit = /\D/; // not digit
let word = /\w/;   // alphanumeric + _
let nonWord = /\W/;
let space = /\s/;  // whitespace
let nonSpace = /\S/;

console.log(digit.test("123")); // true
console.log(nonDigit.test("123")); // false

// ====================== Groups and Capturing ======================
let group = /(ab)+/;
console.log(group.test("abab")); // true
console.log(group.test("ab"));   // true
console.log(group.test("a"));    // false

// Backreference example
let backref = /(\w)\1/; // matches double letters
console.log(backref.test("book")); // true
console.log(backref.test("cat"));  // false

// ====================== Boundaries ======================
let wordBoundary = /\bcat\b/; // exact word "cat"
console.log(wordBoundary.test("a cat")); // true
console.log(wordBoundary.test("catch")); // false

// ====================== Lookahead and Lookbehind ======================
// Positive lookahead (?=)
let positiveLookahead = /Hello(?= World)/;
console.log(positiveLookahead.test("Hello World")); // true
console.log(positiveLookahead.test("Hello There")); // false

// Negative lookahead (?!)
let negativeLookahead = /Hello(?! World)/;
console.log(negativeLookahead.test("Hello There")); // true
console.log(negativeLookahead.test("Hello World")); // false

// Positive lookbehind (?<=)
let positiveLookbehind = /(?<=Hello )World/;
console.log(positiveLookbehind.test("Hello World")); // true

// Negative lookbehind (?<!)
let negativeLookbehind = /(?<!Hello )World/;
console.log(negativeLookbehind.test("Hi World")); // true
console.log(negativeLookbehind.test("Hello World")); // false

// ====================== Flags ======================
// i -> case insensitive, g -> global, m -> multiline
let flags = /hello/gi;
console.log("Hello hello".match(flags)); // ["Hello", "hello"]

// ====================== Common Examples ======================
// Email validation
let emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
console.log(emailPattern.test("test@example.com")); // true

// Phone number validation
let phonePattern = /^\d{10}$/;
console.log(phonePattern.test("1234567890")); // true

// URL validation
let urlPattern = /^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/[\w-]*)*$/;
console.log(urlPattern.test("https://www.example.com")); // true

// Replace example
let text = "Hello world";
console.log(text.replace(/world/, "JS")); // Hello JS

// Split example
let csv = "a,b,c,d";
console.log(csv.split(/,/)); // ["a","b","c","d"]

// Match all digits
let digitsText = "There are 123 apples";
console.log(digitsText.match(/\d+/g)); // ["123"]
