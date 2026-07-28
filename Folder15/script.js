let arr = [];
let size = Number(prompt("How many numbers?"));

for (let i = 0; i < size; i++) {
  arr[i] = Number(prompt("Enter Number " + (i + 1)));
}

document.write("Original Array:<br>");

for (let i = 0; i < arr.length; i++) {
  document.write(arr[i] + " ");
}

document.write("<br><br>");

document.write("Reverse Array:<br>");

for (let i = arr.length - 1; i >= 0; i--) {
  document.write(arr[i] + " ");
}
