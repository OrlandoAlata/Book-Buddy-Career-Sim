import Books from "./Books/Books";
import SingleBook from "./Books/SingleBook";
import AddBookForm from "./Books/AddBookForm";
import Login from "./Auth/Login";
import Register from "./Auth/Register";
import AboutMe from "./Auth/AboutMe";
import Layout from "./Layout";
import { useEffect, useState } from "react";
import axios from "axios";
import { Routes, Route } from "react-router";

function App() {
  const [books, setBooks] = useState([]);
  const [user, setUser] = useState({});

  const authenticate = async () => {
    try {
      const token = window.localStorage.getItem("token");
      const { data } = await axios.get(
        "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/users/me",
        {
          headers: {
            Authorization: `Bearer ${token}`, //in the API it states that Authorization header should be a string with the Bearer token
          },
        }
      );
      setUser(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const fetchReserves = async () => {
      const token = window.localStorage.getItem("token");
      const { data } = await axios.get(
        "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/reservations",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log(data);
    };
    if (window.localStorage.getItem("token")) {
      fetchReserves();
    }
  }, [user.id]);

  useEffect(() => {
    if (window.localStorage.getItem("token")) {
      authenticate();
    }
  }, [user.id]);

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
        Book Buddy
      </h1>
      {user.id ? (
        <h3>
          Hey! Welcome back {user.firstname} {user.lastname}
        </h3>
      ) : null}
      <Routes>
        <Route element={<Layout user={user} setUser={setUser} />}>
          <Route index element={<Books books={books} />} />
          <Route path="/allBooks" element={<Books books={books} />} />
          <Route path="/allBooks/:id" element={<SingleBook books={books} />} />
          <Route path="/addBook" element={<AddBookForm />} />
          <Route
            path="/login"
            element={<Login authenticate={authenticate} />}
          />
          <Route path="/register" element={<Register />} />
          <Route path="/aboutMe" element={<AboutMe user={user} />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
