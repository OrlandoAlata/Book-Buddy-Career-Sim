import axios from "axios";
import { useNavigate } from "react-router";

const Login = ({ authenticate }) => {
  const navigate = useNavigate();
  const login = async (formData) => {
    const email = formData.get("email");
    const password = formData.get("password");
    const user = {
      email,
      password, //these are syntactic sugars for username: username, password: password,
    };
    try {
      const { data } = await axios.post(
        "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/users/login",
        email
      ); //remember that await needs to be an async function, check line 4.
      window.localStorage.setItem("token", data.token);
      authenticate();
      navigate("/");
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div>
      <h1>Login</h1>
      <form id="loginForm" action={login}>
        <label>
          Email:
          <input type="email" name="email" />
        </label>

        <label>
          Password:
          <input type="password" name="password"></input>
        </label>
        <br></br>
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
