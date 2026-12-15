
// Get input elements
const num1 = document.getElementById("a");
const num2 = document.getElementById("b");

// Get result element
const result = document.getElementById("result");

// Addition function
function add(a, b) {
    return a + b;
}

// Subtraction function
function subtract(a, b) {
    return a - b;
}

// Multiplication function
function multiply(a, b) {
    return a * b;
}

// Division function
function divide(a, b) {
    if (b === 0) {
        return "Error: Cannot divide by zero!";
    }

    return a / b;
}

// Perform calculation
function calculate(operation) {

    // Read input values
    const a = num1.value.trim();
    const b = num2.value.trim();

    // Validate inputs
    if (a === "" || b === "") {
        result.textContent = "Please enter both numbers.";
        return;
    }

    const number1 = Number(a);
    const number2 = Number(b);

    if (!Number.isFinite(number1) ||
        !Number.isFinite(number2)) {
        result.textContent = "Please enter valid numbers.";
        return;
    }

    let answer;

    // Select operation
    switch (operation) {

        case "+":
            answer = add(number1, number2);
            break;

        case "-":
            answer = subtract(number1, number2);
            break;

        case "*":
            answer = multiply(number1, number2);
            break;

        case "/":
            answer = divide(number1, number2);
            break;

        default:
            answer = "Invalid operation!";
    }

    // Display result
    result.textContent = "Result: " + answer;
}

// Attach click events to buttons
document.querySelectorAll("#operations button")
    .forEach(button => {
        button.addEventListener("click", function () {
            calculate(this.dataset.op);
        });
    });
