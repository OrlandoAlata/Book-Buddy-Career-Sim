import Books from "./Books/Books";
import { useEffect } from "react";

function App() {
  useEffect(() => {}, []);

  return (
    <div>
      <h1>
        <img id="logo-image" src="books.png" />
        Library App
      </h1>
      <Books />
      <SingleBook />
    </div>
  );
}

export default App;
