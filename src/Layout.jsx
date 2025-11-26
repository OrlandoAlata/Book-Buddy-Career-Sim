import { Outlet } from "react-router";
import "./App.css";
import NavBar from "./NavBar";

const Layout = ({ user, setUser }) => {
  return (
    <div>
      <NavBar user={user} setUser={setUser} />
      <div>
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
