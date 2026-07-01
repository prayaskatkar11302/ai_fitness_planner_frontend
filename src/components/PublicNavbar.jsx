import { Link } from "react-router-dom";

function PublicNavbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <Link className="navbar-brand" to="/">
          AI Fitness Planner
        </Link>

        <div className="ms-auto">

          <Link
            to="/"
            className="btn btn-outline-light me-2"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="btn btn-success"
          >
            Register
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default PublicNavbar;