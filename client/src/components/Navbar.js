import { Link } from "react-router-dom";

function Navbar() {

  return (

    <nav className="navbar navbar-dark bg-dark navbar-expand-lg">

      <div className="container">

        <Link className="navbar-brand" to="/">
          Blog App
        </Link>

        <div>

          <Link
            className="btn btn-outline-light me-2"
            to="/login"
          >
            Login
          </Link>

          <Link
            className="btn btn-outline-light me-2"
            to="/register"
          >
            Register
          </Link>

          <Link
            className="btn btn-warning"
            to="/create"
          >
            Create Blog
          </Link>

        </div>

      </div>

    </nav>

  );
}

export default Navbar;