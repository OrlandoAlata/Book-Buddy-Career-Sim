import "./Books.css";
import { Link, useNavigate } from "react-router";

const Books = ({ books, user = {}, addToRSVP, checkRSVP }) => {
  const navigate = useNavigate();
  const searchBooks = (formData) => {
    const target = formData.get("search");
    navigate(`/allBooks/search?book=${target}`);
  };
  return (
    <div>
      <h3>Search for a book</h3>
      <form action={searchBooks}>
        <input type="text" name="search" />
        <button type="submit">Search</button>
      </form>

      <div className="booksContainer">
        {books.map((book) => {
          return (
            <div className="book" key={book.id}>
              <Link to={`/allBooks/${book.id}`}>
                <h1>{book.title}</h1>
              </Link>
              <p>{book.author}</p>
              <p> {book.description}</p>
              <img src={book.coverimage} />
              <p>{book.available}</p>
              {user.id ? (
                checkRSVP(book.id) ? (
                  <button disabled>Reserved</button>
                ) : (
                  <button
                    onClick={() => {
                      addToRSVP(book.id);
                    }}
                  >
                    Reserve this book
                  </button>
                )
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Books;
