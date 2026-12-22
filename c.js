
const display = document.getElementById("display");

const numbers = document.querySelectorAll(".number");

let firstNumber = "";
let secondNumber = "";
let operator = "";

// 1. Les boutons numériques
numbers.forEach(button => {
    button.addEventListener("click", () => {
        display.value += button.textContent;
    });
});

// 2. Les opérateurs
const operators = document.querySelectorAll(".operators");

operators.forEach(button => {
    button.addEventListener("click", () => {

        if (display.value === "") return;

        firstNumber = display.value;
        operator = button.textContent.trim();

        display.value = "";
    });
});

// 3. Le bouton égal
const equal = document.getElementById("equal");

equal.addEventListener("click", () => {

    if (firstNumber === "" || display.value === "" || operator === "") return;

    secondNumber = display.value;

    let result;

    const a = Number(firstNumber);
    const b = Number(secondNumber);

    if (operator === "+") {
        result = a + b;
    }
    else if (operator === "-") {
        result = a - b;
    }
    else if (operator === "*") {
        result = a * b;
    }
    else if (operator === "/") {
        result = b === 0 ? "Erreur" : a / b;
    }
    else if (operator === "%") {
        result = a % b;
    }

    display.value = result;

    firstNumber = "";
    secondNumber = "";
    operator = "";
});

// 4. Le bouton AC
const ac = document.getElementById("ac");

ac.addEventListener("click", () => {
    display.value = "";
    firstNumber = "";
    secondNumber = "";
    operator = "";
});

// 5. Le bouton effacer
const eff = document.getElementById("eff");

eff.addEventListener("click", () => {
    display.value = display.value.slice(0, -1);
});
