let arr = [];
let size = Number(prompt("How many numbers?"));

for (let i = 0; i < size; i++) {
  arr[i] = Number(prompt("Enter Number " + (i + 1)));
}

let sum = 0;

for (let i = 0; i < arr.length; i++) {
  sum = sum + arr[i];
}

let average = sum / arr.length;

document.write("Average = " + average);
