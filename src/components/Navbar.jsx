import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <Link className="navbar-brand" to="/dashboard">
          AI Fitness Planner
        </Link>

        <div className="ms-auto">

          <Link
            to="/dashboard"
            className="btn btn-outline-light me-2"
          >
            Dashboard
          </Link>

          <Link
            to="/history"
            className="btn btn-outline-light me-2"
          >
            History
          </Link>

          <button
            className="btn btn-danger"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;