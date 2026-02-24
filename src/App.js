import React from "react";
import { evaluate } from "mathjs";
import Output from "./components/Output";
import Input from "./components/Input";
import Buttons from "./components/Buttons";
import "./App.css";

function App() {
  const [input, setInput] = React.useState("0");
  const [output, setOutput] = React.useState(0);

  function clickEventHandling(value) {
    if (value === "C") {
      setInput("0");
      setOutput(0);
    } else if (value === "=") {
      try {
        const result = evaluate(input);
        setOutput(result);
        setInput("0");
      } catch (e) {
        setOutput("Error");
        setInput("0");
      }
    } else if (value === "AC") {
      if (input.length <= 1) {
        setInput("0");
      } else {
        setInput(input.slice(0, -1));
      }
    } else {
      if (input === "0") {
        setInput(value.toString());
      } else {
        setInput(input + value.toString());
      }
    }
  }

  return (
    <div className="container">
      <div className="calculator_frame">
        <Output output={output} />
        <Input input={input} />
        <Buttons clickEventHandling={clickEventHandling} />
      </div>
    </div>
  );
}

export default App;
