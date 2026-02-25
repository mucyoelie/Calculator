import React, { useState } from "react";

export default function Calculator() {
  const [display, setDisplay] = useState("20");

  const buttons = [
    ["AC", "+/-", "%", "÷"],
    ["7", "8", "9", "×"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", ".", "="],
  ];

  const handleClick = (value) => {
    if (value === "AC") {
      setDisplay("0");
    } else if (value === "=") {
      try {
        const result = eval(
          display.replace("×", "*").replace("÷", "/")
        );
        setDisplay(String(result));
      } catch {
        setDisplay("Error");
      }
    } else {
      setDisplay(display === "0" ? value : display + value);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-300">
      <div className="bg-gray-200 shadow-lg w-64">

        {/* Display */}
        <div className="bg-gray-500 text-white text-right text-4xl p-4">
          {display}
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4">

          {buttons.flat().map((btn, index) => (
            <button
              key={index}
              onClick={() => handleClick(btn)}
              className={`
                p-6 text-xl border border-gray-400
                ${
                  ["÷", "×", "-", "+", "="].includes(btn)
                    ? "bg-orange-500 text-white"
                    : "bg-gray-200"
                }
                ${btn === "0" ? "col-span-2" : ""}
                hover:bg-gray-300
              `}
            >
              {btn}
            </button>
          ))}

        </div>
      </div>
    </div>
  );
}