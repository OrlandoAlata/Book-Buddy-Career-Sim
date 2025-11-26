import axios from "axios";

const Login = () => {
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
      ); //remember that await needs to be an async function, check line 4.
      window.localStorage.setItem("token", data.token);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div>
      <h1>Login</h1>
      <form id="loginForm" onSubmit={login}>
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
