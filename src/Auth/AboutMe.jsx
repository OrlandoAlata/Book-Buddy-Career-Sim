import { Link } from "react-router";
const AboutMe = ({ user, reservations = [], returnBook }) => {
  return (
    <div>
      <h2>About me</h2>
      <h3>Name:</h3>
      <p>
        {user.firstname} {user.lastname}
      </p>
      <hr />
      <h3>User ID</h3>
      <p>{user.id}</p>
      <hr />
      <h3>
        {user.firstname} {user.lastname}'s reserved books
      </h3>
      {reservations.length > 0 ? (
        <div className="booksContainer">
          {reservations.map((rsvp) => {
            return (
              <div className="book" key={rsvp.id}>
                <Link to={`/allBooks/${rsvp.id}`}>
                  <h1>{rsvp.title}</h1>
                </Link>
                <p>{rsvp.author}</p>
                <p> {rsvp.description}</p>
                <img src={rsvp.coverimage} alt={rsvp.title} />
                <p>{rsvp.available}</p>
                <br />
                <button
                  onClick={() => {
                    returnBook(rsvp.id);
                  }}
                >
                  Return this book
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <h4>No reservations. Why not reserve a book?</h4>
      )}
    </div>
  );
};

export default AboutMe;
