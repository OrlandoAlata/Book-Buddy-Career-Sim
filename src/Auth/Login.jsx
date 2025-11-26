import axios from "axios";
import { useNavigate } from "react-router";

const Login = ({ authenticate }) => {
  const navigate = useNavigate();
  const login = async (formData) => {
    const email = formData.get("email");
    const password = formData.get("password");
    const user = {
      email,
      password, //these are syntactic sugars for email: email, password: password,
    };
    try {
      const { data } = await axios.post(
        "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/users/login",
        user
      );
      window.localStorage.setItem("token", data.token);
      authenticate();
      navigate("/"); //this line is so we don't get stuck in the login page after we get our login token
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div>
      <h1>Login</h1>
      <form
        id="loginForm"
        onSubmit={(event) => {
          event.preventDefault();
          const formData = new FormData(event.target);
          login(formData); //browser creates submit event, so event is the object representing the event.
        }}
      >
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
