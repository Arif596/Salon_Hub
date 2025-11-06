import React, { useState } from "react";
import { motion } from "framer-motion";
import Config from "../../Data/Config.json";
import "./Login.css";
export default function Login({ onLogin }) {
  // const [role, setRole] = useState("user"); // default role
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(username, password);
  };

  return (
    <div className="container-fluid vh-100 d-flex align-items-center justify-content-center bg-gradient">
      <div
        className="row w-100 login-container shadow-lg rounded-4 overflow-hidden"
        style={{ maxWidth: "950px" }}
      >
        {/* Left Image Section */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="col-md-6 d-none d-md-block p-0"
        >
          <img
            src={Config.loginImage}
            alt="Salon Hub"
            className="w-100 h-100"
            style={{
              objectFit: "cover",
              filter: "brightness(0.9) contrast(1.05)",
            }}
          />
        </motion.div>

        {/* Right Form Section */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="col-md-6 p-5 d-flex flex-column justify-content-center"
        >
          <div className="text-center mb-4">
            <h2 className="fw-bold text-primary">Welcome to Salon Hub</h2>
            <p className="text-muted">Login to manage your salon bookings</p>
          </div>

          {/* Role Buttons */}
          {/* <div className="role-buttons-container mb-4">
            {["user", "admin", "salonAdmin"].map((r) => (
              <button
                key={r}
                type="button"
                className={`btn role-btn ${
                  role === r ? "btn-primary active-role" : "btn-outline-primary"
                } rounded-pill fw-semibold px-4`}
                onClick={() => setRole(r)}
              >
                {r === "user"
                  ? "User"
                  : r === "admin"
                  ? "Admin"
                  : "Salon Admin"}
              </button>
            ))}
          </div> */}

          {/* Login Form */}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="username" className="form-label fw-semibold">
                Username
              </label>
              <input
                type="text"
                id="username"
                className="form-control rounded-3"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label fw-semibold">
                Password
              </label>
              <input
                type="password"
                id="password"
                className="form-control rounded-3"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
            </div>

            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="rememberMe"
                />
                <label className="form-check-label" htmlFor="rememberMe">
                  Remember me
                </label>
              </div>
              <a
                href="#"
                className="text-decoration-none text-primary small fw-semibold"
              >
                Forgot Password?
              </a>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn btn-primary w-100 rounded-3 py-2 fw-semibold shadow-sm"
            >
              Login
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
