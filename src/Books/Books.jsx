import "./Books.css";
import { Link } from "react-router";

const Books = ({ books }) => {
  return (
    <div className="booksContainer">
      {books.map((book) => {
        return (
          <div className="book" key={book.id}>
            <Link to={`/allBooks/${book.id}`}>
              <h1>{book.title}</h1>
            </Link>
            <p>{book.author}</p>
            <p>Price: {book.description}</p>
            <img src={book.coverimage} />
            <p>{book.available}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Books;
