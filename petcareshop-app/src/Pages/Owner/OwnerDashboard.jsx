import React, { useContext, useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { FaPaw, FaCalendarAlt, FaShoppingCart, FaSignOutAlt, FaArrowLeft } from "react-icons/fa";
import { AuthContext } from "../../Context/AuthContext";
import './OwnerDashboard.css';

function OwnerDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  // Redirect nếu chưa login
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  const menu = [
    { name: "Pets", path: "pets", icon: <FaPaw /> },
    { name: "Appointments", path: "appointments", icon: <FaCalendarAlt /> },
    { name: "Cart", path: "cart", icon: <FaShoppingCart /> },
  ];

  const handleLogout = () => {
    logout();
    navigate("/home");
  };

  const handleBack = () => {
    navigate("/home");
  };

  if (!user) return null; // chặn render khi user null

  return (
    <div className="owner-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <button className="btn-back" onClick={handleBack}>
          <FaArrowLeft /> Back
        </button>
        <h2 className="dashboard-title">PetCare Owner</h2>
        <div className="dashboard-user">
          <span>👋 {user.name}</span>
          <button className="btn-logout" onClick={handleLogout}><FaSignOutAlt /> Logout</button>
        </div>
      </header>

      {/* Body */}
      <div className="dashboard-body">
        {/* Sidebar */}
        <aside className="dashboard-sidebar">
          <h6 className="sidebar-title">Owner Panel</h6>
          <nav className="sidebar-menu">
            {menu.map((item) => 
              item.path ? (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `sidebar-menu-item ${isActive ? "active" : ""}`
                  }
                >
                  <span className="icon">{item.icon}</span> {item.name}
                </NavLink>
              ) : null
            )}
          </nav>
        </aside>

        {/* Main content */}
        <main className="dashboard-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default OwnerDashboard;
