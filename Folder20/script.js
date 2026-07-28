let arr = [];
let size = Number(prompt("How many numbers?"));

for (let i = 0; i < size; i++) {
  arr[i] = Number(prompt("Enter Number " + (i + 1)));
}

let unique = [];

for (let i = 0; i < arr.length; i++) {
  let found = false;

  for (let j = 0; j < unique.length; j++) {
    if (arr[i] == unique[j]) {
      found = true;
    }
  }

  if (found == false) {
    unique[unique.length] = arr[i];
  }
}

document.write("Array Without Duplicates:<br>");

for (let i = 0; i < unique.length; i++) {
  document.write(unique[i] + " ");
}
