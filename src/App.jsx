import Books from "./Books/Books";
import SingleBook from "./Books/SingleBook";
import Layout from "./Layout";
import { useEffect, useState } from "react";
import axios from "axios";
import { Routes, Route } from "react-router";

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
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Books books={books} />} />
          <Route path="/allBooks" element={<Books books={books} />} />
          <Route path="/allBooks/:id" element={<SingleBook books={books} />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
