const AboutMe = ({ user }) => {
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
    </div>
  );
};

export default AboutMe;
