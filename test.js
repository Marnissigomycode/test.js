function reverseString(str) {
  return str.split("").reverse().join("");
}
function countCharacters(str) {
  return str.length;
}
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
function findMax(arr) {
  return Math.max(...arr);
}
function findMin(arr) {
  return Math.min(...arr);
}
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}
function filterArray(arr, conditionFn) {
  return arr.filter(conditionFn);
}

// Example use:
const result = filterArray([1, 5, 8, 2], num => num > 3);
// result = [5, 8]
function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}
function factorial(n) {
  if (n < 0) return "Negative numbers don’t have factorials.";
  if (n === 0) return 1;
  return n * factorial(n - 1);
}
