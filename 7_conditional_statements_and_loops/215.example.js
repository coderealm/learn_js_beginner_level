// filename: 215.example.js

const itemsInCart = 0;
console.log(itemsInCart || 10); // 10 (maybe wrong!)
console.log(itemsInCart ?? 10); // 0  (keeps valid zero)
