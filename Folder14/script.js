let arr = [];
let size = Number(prompt("How many numbers?"));

for (let i = 0; i < size; i++) {
  arr[i] = Number(prompt("Enter Number " + (i + 1)));
}

let even = 0;
let odd = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 2 == 0) {
    even++;
  } else {
    odd++;
  }
}

document.write("Even Numbers = " + even + "<br>");
document.write("Odd Numbers = " + odd);
