import axios from "axios";

const Login = () => {
  const login = async (formData) => {
    const username = formData.get("username");
    const password = formData.get("password");
    const user = {
      username,
      password, //these are syntactic sugars for username: username, password: password,
    };
    try {
      const { data } = await axios.post(
        "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/login",
        user
      ); //remember that await needs to be an async function, check line 2.
      console.log(data);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div>
      <h1>Login</h1>
      <form id="loginForm" action={login}>
        <label>
          Username:
          <input type="text" name="username" />
        </label>
        <label>
          Password:
          <input type="password" name="password"></input>
        </label>
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
