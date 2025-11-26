import axios from "axios";
import { useNavigate } from "react-router";

const Register = () => {
  const navigate = useNavigate();

  const register = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const firstname = formData.get("firstname");
    const lastname = formData.get("lastname");
    const email = formData.get("email");
    const password = formData.get("password");

    const user = {
      firstname,
      lastname,
      email,
      password,
    };
    try {
      const { data } = await axios.post(
        "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/users/register",
        user
      );
      alert("Thank you for registering!");
      navigate("/");
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div>
      <h2>Register</h2>
      <form id="registerForm" onSubmit={register}>
        <label>
          First Name:
          <input type="text" name="firstname" />
        </label>
        <label>
          Last Name:
          <input type="text" name="lastname" />
        </label>
        <label>
          Email:
          <input type="email" name="email" />
        </label>
        <label>
          Password:
          <input type="password" name="password"></input>
        </label>
        <br></br>
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
