import { useParams } from "react-router";

const SingleBook = ({ books }) => {
  const { id } = useParams();
  const singleBook = books.find((book) => {
    return book.id === id * 1;
  });

  return (
    <div>
      <h2>{singleBook.name}</h2>
    </div>
  );
};

export default SingleBook;
