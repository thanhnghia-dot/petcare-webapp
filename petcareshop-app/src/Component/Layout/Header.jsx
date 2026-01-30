import React, { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { AuthContext } from "../../Context/AuthContext";
import "./Header.css";

export default function Header() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="header">
      <div className="container header-container">
        <NavLink to="/" className="logo">PetCare 🐾</NavLink>
<nav className="main-nav">
  <ul className="main-nav-links">
    <li>
      <NavLink to="/home" className={({ isActive }) => isActive ? "active" : ""}>
        🏠 Home
      </NavLink>
    </li>
    <li>
      <NavLink to="/shop" className={({ isActive }) => isActive ? "active" : ""}>
        🛒 Shop
      </NavLink>
    </li>
    <li>
      <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>
        ℹ️ About
      </NavLink>
    </li>
    <li>
      <NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>
        📞 Contact
      </NavLink>
    </li>
  </ul>
</nav>

        <div className="user-actions">
          {user ? (
            <div className="user-dropdown-wrapper">
              <span
                className="user-name"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                Hi, {user.name} ⬇
              </span>

              <AnimatePresence>
                {showDropdown && (
                  <motion.div
                    className="dropdown"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <NavLink
                      to={user.roles[0] === "PET_OWNER" ? "/owner/dashboard" : "/"}
                      className="dropdown-item"
                      onClick={() => setShowDropdown(false)}
                    >
                      My Pet
                    </NavLink>
                    <span className="dropdown-item logout-item" onClick={handleLogout}>
                      Logout
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="auth-buttons">
              <NavLink to="/login" className="btn btn-outline">Login</NavLink>
              <NavLink to="/register" className="btn btn-primary">Sign Up</NavLink>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
