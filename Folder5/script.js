let numberr = prompt("Enter the number Who's Factorail you want");
let factorial = 1;
for (let i = 1; i <= numberr; i++) {
  factorial *= i;
}
document.write(` The factorial of ${numberr} is ${factorial}`);
