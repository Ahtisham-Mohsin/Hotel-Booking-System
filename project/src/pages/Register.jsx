import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { authAPI, hotelAPI } from "../services/apiService";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [hotel, setHotel] = useState("");
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (role === "receptionist") {
      fetchHotels();
    }
  }, [role]);

  const fetchHotels = async () => {
    try {
      const response = await hotelAPI.getAll();
      if (response.success) {
        setHotels(response.hotels);
      }
    } catch (err) {
      console.error("Error fetching hotels:", err);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name || !email || !password) {
      setError("Please fill all required fields");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long");
      return;
    }

    if (role === "receptionist" && !hotel) {
      setError("Please select a hotel for receptionist role");
      return;
    }

    setLoading(true);

    try {
      const userData = { name, email, password, role };
      if (role === "receptionist") {
        userData.hotel = hotel;
      }

      const response = await authAPI.register(userData);

      if (response.success) {
        setSuccess("Registration successful! Redirecting to login...");
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
      console.error("Registration error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <h1>Register</h1>
      <form onSubmit={handleRegister} className="register-form">
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <label>Full Name:</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={loading}
          required
        />

        <label>Email:</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
          required
        />

        <label>Password:</label>
        <input
          type="password"
          placeholder="Enter your password (min 8 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={loading}
          required
        />

        <label>Role:</label>
        <select 
          value={role} 
          onChange={(e) => setRole(e.target.value)}
          disabled={loading}
        >
          <option value="user">User</option>
          <option value="receptionist">Receptionist</option>
          <option value="admin">Admin</option>
        </select>

        {role === "receptionist" && (
          <>
            <label>Assign Hotel:</label>
            <select 
              value={hotel} 
              onChange={(e) => setHotel(e.target.value)}
              disabled={loading}
              required
            >
              <option value="">Select a hotel</option>
              {hotels.map((h) => (
                <option key={h._id} value={h._id}>
                  {h.hotelname} - {h.cityId?.cityname}
                </option>
              ))}
            </select>
          </>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>

        <p>
          Already have an account?{" "}
          <span className="login-link" onClick={() => !loading && navigate("/login")}>
            Login
          </span>
        </p>
      </form>
    </div>
  );
};

export default Register;