// filename: 260.example.js

function multiplier(factor) {
  return function (number) {
    return number * factor;
  };
}
const double = multiplier(2);
double(5);
