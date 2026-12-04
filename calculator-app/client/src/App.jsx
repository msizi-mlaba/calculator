import { useState, useEffect } from "react"; // import dependencies for state management and side effects for server communication
import { calculateAnswer } from "./utils/evaluator.js" // import the calculation function

function App() {
  const [firstNumber, setFirstNumber] = useState(""); // state for the first number input
  const [operator, setOperator] = useState(""); // state for the operator input
  const [secondNumber, setSecondNumber] = useState(""); // state for the second number input
  const [justFinished, setJustFinished] = useState(false); // state to track if a calculation was just completed
  const [history, setHistory] = useState([]); // state for the history of calculations

  // function to fetch the calculation history from the server
  async function loadHistory() {
    const response = await fetch("http://localhost:27017/history"); // fetch history from the server
    const data = await response.json(); // parse (convert) the response into JSON
    setHistory(data); // put the history list in the "data" memory box
  }

  // run loadHistory() one time automatically right when the webpage opens
  useEffect(function () {
    loadHistory(); // call the function to load history
  }, []); // empty array means "run this effect only once"

  // Runs when the user clicks any number button (0 through 9)
  function handleNumberClick(num) {
    // If we just finished a math problem and haven't picked a math sign, start a fresh number
    if (justFinished === true && operator === "") {
      setFirstNumber(num);
      setJustFinished(false);
      return;
    }

    // If no math sign is chosen yet, add this digit onto the first number
    if (operator === "") {
      setFirstNumber(firstNumber + num);
    } else {
      // Otherwise, add this digit onto the second number
      setSecondNumber(secondNumber + num);
    }
  }

  // Runs when the user clicks +, -, *, or /
  function handleOperatorClick(chosenSign) {
    // Do nothing if they haven't typed a first number yet
    if (firstNumber === "") {
      return;
    }

    // We are continuing a math problem, so turn off justFinished
    setJustFinished(false);

    // Save the chosen math sign
    setOperator(chosenSign);
  }

  // Runs when the user clicks "C" (Clear)
  function handleClear() {
    // Reset all memory boxes back to empty
    setFirstNumber("");
    setOperator("");
    setSecondNumber("");
    setJustFinished(false);
  }

  // Runs when the user clicks "=" (Equals)
  async function handleEquals() {
    // Do nothing if any part of the math problem is still missing
    if (firstNumber === "" || operator === "" || secondNumber === "") {
      return;
    }

    // Use our helper function from evaluator.js to find the answer
    const answer = calculateAnswer(firstNumber, operator, secondNumber);

    // If the helper returned "Error" (because of dividing by zero), warn the user and reset
    if (answer === "Error") {
      alert("Oops! You cannot divide by zero.");
      handleClear();
      return;
    }

    // Create a neat text version of the problem, like "8 + 4"
    const problemText = firstNumber + " " + operator + " " + secondNumber;

    // Send the problem and answer to our waiter server to save in MongoDB Atlas
    await fetch("http://localhost:27017/history", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        problem: problemText,
        answer: answer,
      }),
    });

    // Show the answer on the calculator screen and clear the rest
    setFirstNumber(answer);
    setOperator("");
    setSecondNumber("");
    setJustFinished(true);

    // Reload the history list from MongoDB so the new calculation appears right away
    loadHistory();
  }

  // Runs when the user clicks "Clear History"
  async function handleClearHistory() {
    // Tell our waiter server to erase everything in the database
    await fetch("http://localhost:27017/history", {
      method: "DELETE",
    });

    // Refresh the history list on screen (now empty)
    loadHistory();
  }

  // Build the text to show on the calculator screen ("0" when empty)
  let screenText = "0";
  if (firstNumber !== "") {
    screenText = (firstNumber + " " + operator + " " + secondNumber).trim();
  }

  return (
    // Outer page container: light background, centred vertically and horizontal
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p6">
      <h1 className="text-3xl font-bold text-slate-800 mb-6">Basic Calculator</h1>
      <div className="flex flex-col md:flex-row gap-8 w-full max-w-2xl">
        <div className="bg-slate-800 p-6 rounded-2xl w-ful md:w-1/2">
          <div className="bg-slate-900 text-white text-right text-3xl font-mono p-4 rounded-xl mb-4 overflow-x-auto">
            {screenText}
          </div>
          <div className="grid grid-cols-4 gap-3">
            <button onClick={function () { handleNumberClick("7"); }} className="bg-slate-600 hover:bg-slate-500 text-white text-xl font-bold py-4 rounded-xl cursor-pointer">
              7
            </button>
            <button onClick={function () { handleNumberClick("8"); }} className="bg-slate-600 hover:bg-slate-500 text-white text-xl font-bold py-4 rounded-xl cursor-pointer">
              8
            </button>
            <button onClick={function () { handleNumberClick("9"); }} className="bg-slate-600 hover:bg-slate-500 text-white text-xl font-bold py-4 rounded-xl cursor-pointer">
              9
            </button>
            <button onClick={function () { handleOperatorClick("/"); }} className="bg-slate-600 hover:bg-slate-500 text-white text-xl font-bold py-4 rounded-xl cursor-pointer">
              ÷
            </button>
            <button onClick={function () { handleNumberClick("4"); }} className="bg-slate-600 hover:bg-slate-500 text-white text-xl font-bold py-4 rounded-xl cursor-pointer">
              4
            </button>
            <button onClick={function () { handleNumberClick("5"); }} className="bg-slate-600 hover:bg-slate-500 text-white text-xl font-bold py-4 rounded-xl cursor-pointer">
              5
            </button>
            <button onClick={function () { handleNumberClick("6"); }} className="bg-slate-600 hover:bg-slate-500 text-white text-xl font-bold py-4 rounded-xl cursor-pointer">
              6
            </button>
            <button onClick={function () { handleOperatorClick("*"); }} className="bg-slate-600 hover:bg-slate-500 text-white text-xl font-bold py-4 rounded-xl cursor-pointer">
              ×
            </button>
            <button onClick={function () { handleNumberClick("1"); }} className="bg-slate-600 hover:bg-slate-500 text-white text-xl font-bold py-4 rounded-xl cursor-pointer">
              1
            </button>
            <button onClick={function () { handleNumberClick("2"); }} className="bg-slate-600 hover:bg-slate-500 text-white text-xl font-bold py-4 rounded-xl cursor-pointer">
              2
            </button>
            <button onClick={function () { handleNumberClick("3"); }} className="bg-slate-600 hover:bg-slate-500 text-white text-xl font-bold py-4 rounded-xl cursor-pointer">
              3
            </button>
            <button onClick={function () { handleOperatorClick("-"); }} className="bg-slate-600 hover:bg-slate-500 text-white text-xl font-bold py-4 rounded-xl cursor-pointer">
              -
            </button>
            <button
              onClick={handleClear}
              className="bg-rose-500 hover:bg-rose-400 text-white text-xl font-bold py-4 rounded-xl cursor-pointer"
            >
              C
            </button>
            <button onClick={function () { handleNumberClick("0"); }} className="bg-slate-600 hover:bg-slate-500 text-white text-xl font-bold py-4 rounded-xl cursor-pointer">
              0
            </button>
            <button onClick={function () { handleOperatorClick("+"); }} className="bg-slate-600 hover:bg-slate-500 text-white text-xl font-bold py-4 rounded-xl cursor-pointer">
              +
            </button>
            <button
              onClick={handleEquals}
              className="bg-emerald-500 hover:bg-emerald-400 text-white text-xl font-bold py-4 rounded-xl cursor-pointer"
            >
              =
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-xl w-full md:w-1/2 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-800">Saved History</h2>
            <button className="text-sm bg-rose-100 hover:bg-rose-200 text-rose-700 font-semifold px-3 py-1 rounded-lg cursor-pointer" onClick={handleClearHistory}>
              Clear History
            </button>
          </div>
          {history.length === 0 ? (
            <p className="text-slate-400 text-center mt-10">
              No saved math problems yet. Try solving one!
            </p>
          ) : (<ul className="space-y-2 overflow-y-auto max-h-72">
            {history.map(function (item) {
              return (
                <li className="bg-slate-50 border border-slate-200 p-3 rounded-xl flex justify-between-items-center" key={item._id}>
                  <span className="text-slate-600 font-mono">
                    {item.problem}
                  </span>
                  <span className="text-emerald-600 font-bold font-mono text-lg">
                    = {item.answer}
                  </span>
                </li>
              );
            })}
          </ul>)}
        </div>
      </div>
    </div>
  );
};

export default App;