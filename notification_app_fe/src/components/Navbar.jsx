import { Link } from "react-router-dom";

function Navbar() {

  return (

    <div
      style={{
        display: "flex",
        gap: "20px",
        padding: "20px",
        backgroundColor: "black"
      }}
    >

      <Link
        to="/"
        style={{ color: "white" }}
      >
        All Notifications
      </Link>

      <Link
        to="/priority"
        style={{ color: "white" }}
      >
        Priority Notifications
      </Link>

    </div>

  );

}

export default Navbar;