// filename: 241.example.js

function greet(name, callback) {
  callback(name);
}

greet("Sam", function (name) {
  console.log("Hello,", name);
});
