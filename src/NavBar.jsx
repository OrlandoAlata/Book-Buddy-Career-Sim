import { Link, useNavigate } from "react-router";

const NavBar = ({ user, setUser }) => {
  const navigate = useNavigate();
  const logout = () => {
    window.localStorage.removeItem("token");
    setUser({});
  };
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="allBooks"> All Books</Link>
      <Link to="addBook">Add a new book</Link>
      {user.id ? (
        <span>
          <Link to="/aboutMe">About Me</Link>
          <Link onClick={logout} to="/">
            Logout{" "}
          </Link>
        </span>
      ) : (
        <span>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </span>
      )}
    </nav>
  );
};

export default NavBar;
