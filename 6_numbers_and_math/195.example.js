// filename: 195.example.js

let value = Number("abc");
if (Number.isNaN(value)) {
  console.log("Invalid input");
} else {
  console.log("Valid:", value);
}
