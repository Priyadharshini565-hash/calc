
import React, { useState } from "react";
import "./calc.css";

function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const clear = () => {
    setInput("");
  };

  const calculate = () => {
    try {
      setInput(String(eval(input)));
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="calculator">
      <h2>Simple Calculator</h2>

      <input type="text" value={input} readOnly />

      <div className="buttons">
        {["7", "8", "9", "/",
          "4", "5", "6", "*",
          "1", "2", "3", "-",
          "0", ".", "=", "+"].map((item) => (
          <button
            key={item}
            onClick={() =>
              item === "="
                ? calculate()
                : handleClick(item)
            }
          >
            {item}
          </button>
        ))}

        <button className="clear" onClick={clear}>
          C
        </button>
      </div>
    </div>
  );
}

export default Calculator;
