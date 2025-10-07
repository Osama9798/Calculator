function display(e) {
  if (e.target.textContent != "=") {
    displayScreen.textContent += e.target.textContent;
  }
}

function operate(e) {
  if (e.target.textContent == "+") {
  }
  num1 += parseInt(displayScreen.textContent);
  displayScreen.textContent += e.target.textContent;
  operationScreen.textContent = `${num1}${e.target.textContent}`;
  displayScreen.textContent = "";
}
let num1 = 0;
let num2;
let displayScreen = document.querySelector("#display-result");
let operationScreen = document.querySelector("#display-operations");
const numBtn = [...document.querySelectorAll("#numButton")];
const operationBtn = [...document.querySelectorAll("#operationBtn")];
numBtn.forEach((element) =>
  element.addEventListener("click", (e) => display(e))
);
operationBtn.forEach((element) =>
  element.addEventListener("click", (e) => {
    operate(e);
  })
);
