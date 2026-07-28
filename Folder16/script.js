let text = prompt("Enter a String");

let reverse = "";

for (let i = text.length - 1; i >= 0; i--) {
  reverse = reverse + text[i];
}

document.write("Original = " + text + "<br>");
document.write("Reverse = " + reverse);
