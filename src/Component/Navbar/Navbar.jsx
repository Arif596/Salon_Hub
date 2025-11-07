import React from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import "./Navbar.css";
import SalonLogo from "../../assets/salon-logo.png";
import UserAvatar from "../../assets/avatar.png";
import { NavLinksByRole } from "../../Constants/NavLinks.js";

export default function Navbar({ onLogout, role }) {
  const links = role ? NavLinksByRole[role] : [];

  // Example notifications (you can later fetch from backend)
  const notifications = {
    user: [
      "💇‍♀️ Your booking confirmed",
      "💳 Payment received successfully",
      "🌟 New salon offers available",
    ],
    salonAdmin: [
      "📅 New appointment booked",
      "💰 Payout released",
      "👩‍🦰 Customer left a review",
    ],
    admin: [
      "🧾 New subscription purchased",
      "⚙️ System maintenance scheduled",
      "👥 New user registered",
    ],
  };

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="navbar navbar-expand-lg navbar-dark salon-navbar shadow-lg px-4 py-3 mx-auto mt-3"
    >
      <div className="container-fluid">
        {/* ===== Logo ===== */}
        <NavLink
          className="navbar-brand d-flex align-items-center gap-2"
          to="/"
        >
          <img src={SalonLogo} alt="Salon Hub Logo" className="salon-logo" />
          <span className="fw-bold fs-4 text-white">
            Salon <span className="text-highlight">Hub</span>
          </span>
        </NavLink>

        {/* ===== Toggler ===== */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* ===== Navbar Links + Profile ===== */}
        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarNav"
        >
          <ul className="navbar-nav align-items-center gap-3">
            {/* Dynamic Nav Links */}
            {links.map((link) => (
              <li key={link.path} className="nav-item">
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `nav-link fw-semibold ${isActive ? "active" : ""}`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}

            {/* ===== Profile Dropdown (Dynamic by Role) ===== */}
            <li className="nav-item dropdown">
              <img
                src={UserAvatar}
                alt="User"
                className="rounded-circle dropdown-toggle"
                id="profileDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                style={{ width: "40px", height: "40px", cursor: "pointer" }}
              />

              <ul
                className="dropdown-menu dropdown-menu-end shadow"
                aria-labelledby="profileDropdown"
                style={{ width: "260px" }}
              >
                {/* Common: Profile */}
                <li>
                  <NavLink className="dropdown-item" to="/profile">
                    <i className="bi bi-person-circle me-2"></i> Profile
                  </NavLink>
                </li>

                {/* Divider */}
                <li>
                  <hr className="dropdown-divider" />
                </li>

                {/* Role-based Notifications */}
                {notifications[role] && (
                  <>
                    <li className="px-3">
                      <div className="d-flex align-items-center justify-content-between mb-2">
                        <span className="fw-semibold text-secondary">
                          Notifications
                        </span>
                        <span
                          className="badge bg-danger rounded-pill"
                          style={{ fontSize: "0.7rem" }}
                        >
                          {notifications[role].length}
                        </span>
                      </div>

                      <div style={{ maxHeight: "150px", overflowY: "auto" }}>
                        {notifications[role].map((note, i) => (
                          <div key={i} className="small mb-2">
                            {note}
                          </div>
                        ))}
                      </div>

                      <NavLink
                        to="/notifications"
                        className="dropdown-item text-center text-primary small mt-2"
                      >
                        View all
                      </NavLink>
                    </li>
                    <li>
                      <hr className="dropdown-divider" />
                    </li>
                  </>
                )}

                {/* Admin-specific options */}
                {role === "admin" && (
                  <>
                    <li>
                      <NavLink className="dropdown-item" to="/admin/settings">
                        <i className="bi bi-gear me-2"></i> Admin Settings
                      </NavLink>
                    </li>
                    <li>
                      <hr className="dropdown-divider" />
                    </li>
                  </>
                )}

                {/* Logout */}
                <li>
                  <button
                    className="dropdown-item text-danger"
                    onClick={onLogout}
                  >
                    <i className="bi bi-box-arrow-right me-2"></i> Logout
                  </button>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </motion.nav>
  );
}
