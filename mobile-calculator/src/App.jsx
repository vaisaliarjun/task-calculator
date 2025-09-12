import React from "react";
import Calculator from "./components/Calculator";
import "./App.css";

function App() {
  return (
    <div className="App">
      <h1 style={{ textAlign: "center", marginTop: "24px" }}>Calculator</h1>
      <Calculator />
      <p className="read-the-docs">
        Click or type to use the calculator
      </p>
    </div>
  );
}

export default App;
