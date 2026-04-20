const integrate = (coefficient, exponent) =>
  `${coefficient / (exponent + 1)}x^${(exponent % coefficient) + 1}`;

console.log(integrate(3, 2));
console.log(integrate(12, 5));
console.log(integrate(20, 1));
console.log(integrate(40, 3));
console.log(integrate(90, 2));
