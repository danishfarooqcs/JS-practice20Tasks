let arr = [];
let size = Number(prompt("How many numbers?"));

for (let i = 0; i < size; i++) {
  arr[i] = Number(prompt("Enter Number " + (i + 1)));
}

let largest = arr[0];

for (let i = 1; i < arr.length; i++) {
  if (arr[i] > largest) {
    largest = arr[i];
  }
}

document.write("Largest Number = " + largest);
