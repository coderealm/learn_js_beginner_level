// filename: 16.example.js

/* Calculates the total price including tax
 * @param {number} price - The base price
 * @param {number} tax - The tax amount
 * @returns {number} Total price
 */
function calculateTotal(price, tax) {
  return price + tax;
}
const result = calculateTotal(19.99, 5);
console.log(result);
