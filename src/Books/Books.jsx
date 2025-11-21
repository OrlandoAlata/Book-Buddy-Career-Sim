import "./Books.css";

const Books = ({ books }) => {
  return (
    <div className="booksContainer">
      {books.map((book) => {
        return (
          <div className="book" key={book.id}>
            <a href="#">
              <h1>{book.title}</h1>
            </a>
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
