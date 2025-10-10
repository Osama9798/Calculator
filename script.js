function display(e) {
  if (e.target.textContent != "=") {
    displayScreen.textContent += e.target.textContent;
    num1 = parseInt(displayScreen.textContent);
  }
}

function operate(e) {
  if (operationScreen.textContent == "") {
    displayScreen.textContent = "";
    num2 += num1;
    operationScreen.textContent = `${num1}${e.target.textContent}`;
    return;
  }
  if (operationScreen.textContent.includes("+")) {
    num2 += num1;
    displayScreen.textContent = "";
    operationScreen.textContent = `${num2}${e.target.textContent}`;
  } else if (operationScreen.textContent.includes("-")) {
    num2 -= num1;
    displayScreen.textContent = "";
    operationScreen.textContent = `${num2}${e.target.textContent}`;
  } else if (operationScreen.textContent.includes("x")) {
    num2 *= num1;
    displayScreen.textContent = "";
    operationScreen.textContent = `${num2}${e.target.textContent}`;
  } else if (operationScreen.textContent.includes("/")) {
    num2 /= num1;
    displayScreen.textContent = "";
    operationScreen.textContent = `${num2}${e.target.textContent}`;
  } else if (operationScreen.textContent.includes("^")) {
    num2 **= num1;
    displayScreen.textContent = "";
    operationScreen.textContent = `${num2}${e.target.textContent}`;
  }
  if (e.target.textContent == "=") {
    displayScreen.textContent = "";
    operationScreen.textContent = `${num2}`;
  }
}

let num1 = 0;
let num2 = 0;
let displayScreen = document.querySelector("#display-result");
let operationScreen = document.querySelector("#display-operations");
const numBtn = [...document.querySelectorAll("#numButton")];
const operationBtn = [...document.querySelectorAll("#operationBtn")];
numBtn.forEach((element) =>
  element.addEventListener("click", (e) => {
    display(e);
  })
);
operationBtn.forEach((element) =>
  element.addEventListener("click", (e) => {
    console.log(` num1:${num1} before op num2:${num2}`);
    operate(e);
    console.log(` num1:${num1} after op num2:${num2}`);
  })
);
