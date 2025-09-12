import React, { useState, useEffect } from "react";
import "./Calculator.css";

const buttons = [
  ["AC", "+/-", "%", "/"],
  ["7", "8", "9", "*"],
  ["4", "5", "6", "-"],
  ["1", "2", "3", "+"],
  ["0", ".", "="],
];

function Calculator() {
  const [input, setInput] = useState("");
  const [isResult, setIsResult] = useState(false);

  const handleClick = (value) => {
    if (value === "AC") {
      setInput("");
      setIsResult(false);
    } else if (value === "+/-") {
      if (input) {
        if (input.startsWith("-")) {
          setInput(input.slice(1));
        } else {
          setInput("-" + input);
        }
      }
    } else if (value === "%") {
      if (input) {
        try {
          setInput((parseFloat(input) / 100).toString());
          setIsResult(true);
        } catch {
          setInput("Error");
          setIsResult(true);
        }
      }
    } else if (value === "=") {
      try {
        if (input && input !== "Error") {
          setInput(eval(input).toString());
          setIsResult(true);
        }
      } catch {
        setInput("Error");
        setIsResult(true);
      }
    } else {
      if (isResult) {
        if (!isNaN(value)) {
          setInput(value);
        } else {
          setInput(input + value);
        }
        setIsResult(false);
      } else {
        setInput((prev) => prev + value);
      }
    }
  };

  const isNumber = (btn) => !isNaN(btn);

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key;
      if (
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "."
      ) {
        handleClick(key);
      } else if (key === "Enter" || key === "=") {
        handleClick("=");
      } else if (key === "c" || key === "C" || key === "Backspace") {
        handleClick("AC");
      } else if (key === "%") {
        handleClick("%");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [input, isResult]);

  return (
    <div className="calculator-container">
      <div className="calculator-display">{input || "0"}</div>
      {buttons.map((row, i) => (
        <div key={i} className="calculator-row">
          {row.map((btn) => (
            <button
              key={btn}
              className={
                isNumber(btn)
                  ? "calculator-btn calculator-btn-number"
                  : "calculator-btn"
              }
              aria-label={btn}
              onClick={() => handleClick(btn)}
            >
              {btn}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Calculator;
