// filename: 119.example.js

// A variable has not been assigned a value yet
let name;
const result1 = name;
console.log(result1);

// A function does not return anything
function test() {}
const result2 = test();
console.log(result2);

function greet(name) {
 // name is undefined here
  console.log(name);
}

// A parameter is missing
const result3 = greet();
console.log(result3);
