// filename: 249.example.js

sayHello(); // ReferenceError: Cannot access 'sayHello' before initialization

const sayHello = function () {
  console.log("Hello!");
};
