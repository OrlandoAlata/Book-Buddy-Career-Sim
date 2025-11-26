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
  const [reservations, setReservations] = useState([]); //states

  const authenticate = async () => {
    try {
      const token = window.localStorage.getItem("token");
      const { data } = await axios.get(
        "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/users/me",
        {
          headers: {
            Authorization: `Bearer ${token}`, //according to API we will have to use Bearer
          },
        }
      );
      setUser(data);
    } catch (error) {
      console.error(error);
    }
  };

  const addToRSVP = async (id) => {
    try {
      const token = window.localStorage.getItem("token");
      if (!token) return alert("You must log in to reserve a book!");

      const { data } = await axios.post(
        "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/reservations",
        { bookId: id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const reservedBook = books.find((book) => book.id === id); //looking for reserved book in the books array
      const newReservation = {
        ...reservedBook,
        id: data.id,
      };

      setReservations((previous) => [...previous, newReservation]);

      alert("Book reserved successfully!");
    } catch (error) {
      console.error(error);
      alert(
        "Failed to reserve the book. Please make sure the book is available."
      ); //alert for in case a book is unavailable
    }
  };

  const checkRSVP = (bookId) => {
    return reservations.find((rsvp) => {
      return rsvp.id === bookId;
    });
  };

  const returnBook = async (id) => {
    try {
      const token = window.localStorage.getItem("token");

      await axios.delete(
        `https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/reservations/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setReservations(reservations.filter((reserve) => reserve.id !== id));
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
      setReservations(data);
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
          <Route
            index
            element={
              <Books
                books={books}
                user={user}
                addToRSVP={addToRSVP}
                checkRSVP={checkRSVP}
              />
            }
          />
          <Route path="/allBooks" element={<Books books={books} />} />
          <Route path="/allBooks/:id" element={<SingleBook books={books} />} />
          <Route
            path="/login"
            element={<Login authenticate={authenticate} />}
          />
          <Route path="/register" element={<Register />} />
          <Route
            path="/aboutMe"
            element={
              <AboutMe
                user={user}
                reservations={reservations}
                returnBook={returnBook}
              />
            }
          />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
