// filename: 210.example.js

const loggedIn = true;
const isAdmin = false;

if (loggedIn) {
  if (isAdmin) {
    console.log("Welcome, admin.");
  } else {
    console.log("Welcome, user.");
  }
} else {
  console.log("Please log in.");
}
