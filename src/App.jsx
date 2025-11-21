import Books from "./Books/Books";
import SingleBook from "./Books/SingleBook";
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [books, setBooks] = useState([]);
  useEffect(() => {
    const fetchAllBooks = async () => {
      const { data } = await axios.get(
        "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/books"
      );
      setBooks(data);
    };
    fetchAllBooks();
  }, []);

  return (
    <div>
      <h1>
        <img id="logo-image" src="books.png" />
        Book Library Club
      </h1>
      <Books books={books} />
      <SingleBook />
    </div>
  );
}

export default App;
