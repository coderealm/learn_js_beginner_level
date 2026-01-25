// filename: 11.example.js

function first() {
  second();
}

function second() {
  console.trace("Trace example");
}

first();
