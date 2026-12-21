// Function to get input values
function getNumbers() {
    const a = Number(document.getElementById("num1").value);
    const b = Number(document.getElementById("num2").value);
    return [a, b];
}

// Addition function
function addition() {
    const [a, b] = getNumbers();
    document.getElementById("result").textContent = "Result: " + (a + b);
}

// Subtraction function
function subtraction() {
    const [a, b] = getNumbers();
    document.getElementById("result").textContent = "Result: " + (a - b);
}

// Multiplication function
function multiplication() {
    const [a, b] = getNumbers();
    document.getElementById("result").textContent = "Result: " + (a * b);
}

// Division function
function division() {
    const [a, b] = getNumbers();

    if (b === 0) {
        document.getElementById("result").textContent =
            "Cannot divide by zero!";
    } else {
        document.getElementById("result").textContent = "Result: " + (a / b);
    }
}

// Event listeners for calculator buttons
document.getElementById("add").addEventListener("click", addition);
document.getElementById("subtract").addEventListener("click", subtraction);
document.getElementById("multiply").addEventListener("click", multiplication);
document.getElementById("divide").addEventListener("click", division);
