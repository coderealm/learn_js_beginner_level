// filename: 75.example.js

let isRunning = true;
let count = 0;

while (isRunning) {
  console.log(count);
  count++;
  if (count === 3) {
    isRunning = false;
  }
}
