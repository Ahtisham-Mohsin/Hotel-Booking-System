import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./navbar.css";

const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  // Check if user is logged in
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role"); // optional: "user", "admin", "receptionist"

  // List of cities (can be dynamic later)
  const cities = ["Lahore", "Karachi", "Islamabad"];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/"); // redirect to home
    window.location.reload();
  };

  return (
    <div className="navp">
      <div className="logo">
        <h2>RoyalStay Hotels</h2>
      </div>

      <div className="lnk">

        <div
          className="dropdown"
          onMouseEnter={() => setShowDropdown(true)}
          onMouseLeave={() => setShowDropdown(false)}
        >
          <NavLink to="#">Hotels</NavLink>
          {showDropdown && (
            <div className="dropdown-menu">
              {cities.map((city) => (
                <NavLink key={city} to={`/hotels/${city.toLowerCase()}`}>
                  {city}
                </NavLink>
              ))}
            </div>
          )}
        </div>

        <NavLink to="/gallery">Gallery</NavLink>
        <NavLink to="/menu">Menu</NavLink>
        <NavLink to="/contact">Contact Us</NavLink>
         <NavLink to="/UserDashboard">View Bookings</NavLink>
        
      
      </div>
      <div className="log">
        {/* Login / Logout */}
          {!token ? (
          <NavLink to="/login" className="login-btn">Login</NavLink>
        ) : (
          <div className="user-section">
            <span className="user-role">{role }</span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
