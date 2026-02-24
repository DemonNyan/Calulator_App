import React from "react";
import Output from "./components/Output";
import Input from "./components/Input";
import Buttons from "./components/Buttons";
import "./App.css";

function App() {
  const [input, setInput] = React.useState(0);
  const [output, setOutput] = React.useState(0);

  function clickEventHandling(value) {
    if (value == "C") {
      setInput("0"); // Number 0 အစား String "0" ကို သုံးပါ
      setOutput(0);
    } else if (value == "=") {
      try {
        setOutput(eval(input)); // eval သုံးရင် error handling ထည့်ထားတာ ပိုကောင်းပါတယ်
        setInput("0");
      } catch (e) {
        setOutput("Error");
        setInput("0");
      }
    } else if (value == "AC") {
      // input က String ဖြစ်နေမှ .length နဲ့ .slice က အလုပ်လုပ်မှာပါ
      if (input.toString().length <= 1) {
        setInput("0");
      } else {
        setInput(input.toString().slice(0, -1));
      }
    } else {
      // input က "0" ဖြစ်နေရင် value အသစ်နဲ့ အစားထိုးမယ်၊ မဟုတ်ရင် စာသားချင်း ဆက်မယ်
      input == "0"
        ? setInput(value.toString())
        : setInput(input.toString() + value.toString());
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
