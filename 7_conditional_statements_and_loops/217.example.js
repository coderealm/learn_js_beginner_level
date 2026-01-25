// filename: 217.example.js

/* 
The `numbers` array has 5 elements (items).
Each element in an array has an index, which represents its position in the array.

 1 ➝  index 0
 2 ➝  index 1
 3 ➝  index 2
 4 ➝  index 3
 5 ➝  index 4

 This same pattern of zero-based indexing applies to all arrays in JavaScript.
*/
const numbers = [1, 2, 3, 4, 5]; 
const colors = ["red", "green", "blue"];
const mixedArray = [
  42,                 // number
  "hello",            // string
  true,               // boolean
  null,               // null
  { name: "Sam" },    // object
  [1, 2, 3]           // array
];
console.log(numbers);
console.log(colors);
console.log(mixedArray);
