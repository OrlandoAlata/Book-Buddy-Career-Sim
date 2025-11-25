import { useParams, Link } from "react-router";

const SingleBook = ({ books }) => {
  const { id } = useParams();
  const singleBook = books.find((book) => {
    return book.id === id * 1;
  });

  if (!singleBook) {
    return <div>Loading...</div>;
  }

  return (
    <div className="singleBook">
      <h1>{singleBook.title}</h1>
      <p>{singleBook.description}</p>
      <p>{singleBook.author}</p>
      <p>{singleBook.description}</p>
      <img src={singleBook.coverimage} />
      <p>{singleBook.available}</p>
      <div>
        <Link to="/allBooks">Back to all Books</Link>
      </div>
    </div>
  );
};

export default SingleBook;
