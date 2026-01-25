// filename: 139.example.js

let animal = {
  speak() {
    console.log("Animal speaks");
  }
};

let dog = Object.create(animal);
dog.bark = function () {
  console.log("Woof!");
};

dog.speak(); // inherited
dog.bark();
