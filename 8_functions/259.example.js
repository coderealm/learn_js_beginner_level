// filename: 259.example.js

function greet(fn) {
  fn();
}
greet(() => console.log("Hello!"));
