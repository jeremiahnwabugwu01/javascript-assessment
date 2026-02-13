function reverseString(str) {
  return str.split("").reverse().join("");
}
reverseString("hello"); // "olleh"
function countCharacters(str) {
  return str.length;
}

countCharacters("JavaScript"); // 10
javascript
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
capitalizeWords("hello world"); // "Hello World"




function findMax(arr) {
  return Math.max(...arr);
}
findMax([4, 9, 2, 15]); // 15
function findMin(arr) {
  return Math.min(...arr);
}
findMin([4, 9, 2, 15]); // 2

function sumArray(arr) {
  return arr.reduce((total, num) => total + num, 0);
}
sumArray([1, 2, 3, 4]); // 10
function filterArray(arr, conditionFn) {
  return arr.filter(conditionFn);
}
filterArray([1, 2, 3, 4], num => num % 2 === 0);
// Output: [2, 4]

function factorial(n) {
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

factorial(5); // 120

function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

isPrime(11); // true
isPrime(12); // false
function fibonacci(n) {
  const seq = [];
  let a = 0, b = 1;

  for (let i = 0; i < n; i++) {
    seq.push(a);
    [a, b] = [b, a + b];
  }

  return seq;
}

fibonacci(7); 
// Output: [0, 1, 1, 2, 3, 5, 8]