# Ex04 Simple Calculator - React Project
## Date:07-12-2026
## Name : Priyadharshini R
## Reg No :212224040253

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM
calc.js
```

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
```

calc.css
```

.calculator {
  width: 300px;
  margin: 50px auto;
  padding: 20px;
  background-color: #222;
  border-radius: 12px;
  text-align: center;
  color: white;
}

.calculator input {
  width: 90%;
  height: 45px;
  margin-bottom: 15px;
  font-size: 22px;
  text-align: right;
  padding: 5px;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.buttons button {
  height: 50px;
  font-size: 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  background-color: #eee;
}

.buttons button:hover {
  background-color: #bbb;
}

.buttons .clear {
  grid-column: span 4;
  background-color: #e74c3c;
  color: white;
}
```
app1.js
```
import React from "react";
import Calculator from "./calc";

function App1() {
  return (
    <div>
      <Calculator />
    </div>
  );
}

export default App1;
```



## OUTPUT
![alt text](image.png)


## RESULT
The program for developing a simple calculator in React.js is executed successfully.
