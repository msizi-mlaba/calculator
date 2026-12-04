// This helper function takes two math numbers and a math sign, and gives back the answer.
// We keep it in its own file so App.jsx stays neat and focused on buttons and screens!
export function calculateAnswer(firstNumber, operator, secondNumber) {
    // Turn the text numbers (like "5") into real math numbers (like 5)
    const num1 = Number(firstNumber);
    const num2 = Number(secondNumber);

    // Check which math sign was clicked and do that exact math
    if (operator === "+") {
        return String(num1 + num2);
    } else if (operator === "-") {
        return String(num1 - num2)
    } else if (operator === "*") {
        return String(num1 * num2)
    } else if (operator === "/") {
        // stop dividing by zero, which is a math no-no. If the user tries to do that, we return an error
        if (num2 === 0) {
            return "error: cannot divide by zero";
        }
        return String(num1 / num2);
    }
    return "0"; // If something unexpected happened, return 0 so the app doesn't crash. This should never happen if the buttons are working correctly.
}