import { useState } from "react";

import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [darkMode, setDarkmode] = useState(false);

  return (
    <>
    <div className={darkMode ? "app light" : "app dark"}>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <h2>Count : {count}</h2>
      <button onClick={() => setCount(count - 1)}>Increment</button>
      <br />
      <br />
      <button onClick={() => setCount(0)}>Reset</button>
      <br />
      <br />

      <button onClick={() => setDarkmode(!darkMode)}>Switch to {darkMode ? "Dark" : "Light"} Mode</button>
    </div>
    </>
  );
}

export default App;
