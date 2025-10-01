// Select elements
let heading = document.querySelector("h1");
let btn = document.querySelector("button");

// Change content
heading.textContent = "Updated Heading";

// Change style
heading.style.color = "blue";

// Event Listener
btn.addEventListener("click", function() {
  alert("Button was clicked!");
});
