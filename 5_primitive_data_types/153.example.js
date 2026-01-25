// filename: 153.example.js

let user = {
  admin: true,
  guest: false
};

let role = "admin";
console.log(user[role === "admin" ? "admin" : "guest"]);
