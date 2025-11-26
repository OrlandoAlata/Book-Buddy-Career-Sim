import { Link } from "react-router";

const NavBar = () => {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="allBooks"> All Books</Link>
      <Link to="addBook">Add a new book</Link>
      <Link to="/login">Login</Link>
      <Link to="/register">Register</Link>
    </nav>
  );
};

export default NavBar;
