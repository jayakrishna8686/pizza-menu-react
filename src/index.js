import React from "react";
import ReactDOM from "react-dom/client";

function App() {
  return (
    <>
      <h1>Hello World</h1>
      <Pizza />
    </>
  );
}

function Pizza() {
  return (
    <>
      <img src="/images/spinaci.jpg" alt="Pizza spinaci" />
      <h1>Pizza Spinoci</h1>
      <p>Tomato, mozarella, spinach, and ricotta cheese</p>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App />);
