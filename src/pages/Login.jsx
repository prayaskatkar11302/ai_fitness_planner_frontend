import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

import API from "../services/api";
import { useAuth } from "../context/AuthContext";

function Login() {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [formData, setFormData] = useState({

    email: "",

    password: "",

  });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await API.post("/auth/login", formData);

      login(res.data.token, res.data.user);

      toast.success("Login Successful");

      navigate("/dashboard");

    } catch (error) {

      toast.error(
        error.response?.data?.message || "Login failed."
      );

    }

  };

  return (

    <div className="container mt-5" style={{ maxWidth: "500px" }}>

      <div className="card shadow">

        <div className="card-body">

          <h3 className="text-center mb-4">

            Login

          </h3>

          <form onSubmit={handleSubmit}>

            <input
              type="email"
              name="email"
              placeholder="Email"
              className="form-control mb-3"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              className="form-control mb-3"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button
              className="btn btn-success w-100"
            >
              Login
            </button>

          </form>

          <p className="text-center mt-3">

            Don't have an account?

            <Link to="/register">

              {" "}Register

            </Link>

          </p>

        </div>

      </div>

    </div>

  );

}

export default Login;