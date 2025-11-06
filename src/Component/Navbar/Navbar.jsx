import React from "react";
import { motion } from "framer-motion";
import "./Navbar.css";
import { NavLink } from "react-router-dom";
import SalonLogo from "../../assets/salon-logo.png"; // your logo
import UserAvatar from "../../assets/avatar.png"; // create a default avatar
import { NavLinksByRole } from "../../Constants/NavLinks.js";

export default function Navbar({ onLogout, role }) {
  const links = role ? NavLinksByRole[role] : [];

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="navbar navbar-expand-lg navbar-dark salon-navbar shadow-lg px-4 py-3 mx-auto mt-3"
    >
      <div className="container-fluid">
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src={SalonLogo} alt="Salon Hub Logo" className="salon-logo" />
          <span className="fw-bold fs-4 text-white">
            Salon <span className="text-highlight">Hub</span>
          </span>
        </NavLink>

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

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav align-items-center gap-3">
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

            {/* Profile Dropdown */}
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
                className="dropdown-menu dropdown-menu-end"
                aria-labelledby="profileDropdown"
              >
                <li>
                  <NavLink className="dropdown-item" to="/profile">
                    Profile
                  </NavLink>
                </li>
                <li>
                  <button className="dropdown-item" onClick={onLogout}>
                    Logout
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
