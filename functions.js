function multiply(a, b, c) {
  return a * b * c;
}
 console.log(multiply(1 , 2 , 3));
 
const convertToSecond (a,b) {
  return a * b;
}
console.log(convertToSecond(2, 60));

function fahrenheitToCelsius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9;
}
console.log(fahrenheitToCelsius(100));

function reverseString(text) {
  return text.split("").reverse().join("");
}
console.log("Yaqeen");

function countVowels(name) {
  const matches = text.match(/[aeiou]/gi);
  return matches ? matches.length : 0;
}

function isPrime(number) {
  if (!Number.isInteger(number) || number < 2) {
    return false;
  }

  for (let divisor = 2; divisor <= Math.sqrt(number); divisor++) {
    if (number % divisor === 0) {
      return false;
    }
  }

  return true;
}

console.log(isPrime(7)); // true
console.log(isPrime(10)); // false
console.log(isPrime(1)); // false
console.log(isPrime(2)); // true
