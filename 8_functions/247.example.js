// filename: 247.example.js

function addItem(arr) {
  return [...arr, "new"];
}
const list = [];
const result = addItem(list);
console.log(result);
