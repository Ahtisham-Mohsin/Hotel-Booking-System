import React, { useState, useEffect } from "react";
import "./UserDashboard.css";
import { useNavigate } from "react-router-dom";
import { bookingAPI, userAPI } from "../services/apiService";

const UserDashboard = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [userName, setUserName] = useState("");

  useEffect(() => {
    fetchUserBookings();
  }, []);

  const fetchUserBookings = async () => {
    setLoading(true);
    try {
      const userId = localStorage.getItem("userId");

      // Fetch user details
      const userResponse = await userAPI.getById(userId);
      setUserName(userResponse.user.name);

      // Backend already filters by userid
      const response = await bookingAPI.getAll();

      if (response.success) {
        setBookings(response.bookings);
      }
    } catch (err) {
      console.error("Error fetching bookings:", err);
      setError("Failed to load bookings. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) {
      return;
    }

    try {
      const response = await bookingAPI.update(bookingId, {
        bookingstatus: "Cancelled",
      });

      if (response.success) {
        setBookings((prev) =>
          prev.map((b) =>
            b._id === bookingId ? { ...b, bookingstatus: "Cancelled" } : b
          )
        );
        alert("Booking cancelled successfully!");
      }
    } catch (err) {
      console.error("Error cancelling booking:", err);
      alert("Failed to cancel booking. Please try again.");
    }
  };

  const handleNewBooking = () => {
    navigate("/hotels");
  };

  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case "confirmed":
        return "status-confirmed";
      case "pending":
        return "status-pending";
      case "cancelled":
        return "status-cancelled";
      default:
        return "";
    }
  };

  if (loading) {
    return (
      <div className="user-dashboard">
        <div className="user-dashboard-loading">
          <p>Loading your bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="user-dashboard">
      <div className="user-dashboard-header">
        <div>
          <h2>User Dashboard</h2>
          <p className="welcome-text">Welcome back, {userName}!</p>
        </div>
        <button className="new-booking-btn" onClick={handleNewBooking}>
          + New Booking
        </button>
      </div>

      {error && <div className="user-dashboard-error">{error}</div>}

      <div className="user-dashboard-table">
        <h3>My Bookings</h3>

        {bookings.length === 0 ? (
          <div className="user-dashboard-no-bookings">
            <p>You don't have any bookings yet.</p>
            <button className="new-booking-btn" onClick={handleNewBooking}>
              Make Your First Booking
            </button>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Guest Name</th>
                  <th>Hotel</th>
                  <th>Room</th>
                  <th>Check-in</th>
                  <th>Check-out</th>
                  <th>Status</th>
                  <th>Total Amount</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking._id}>
                    <td>{booking.guestname}</td>
                    <td>{booking.hotelid?.hotelname || "N/A"}</td>
                    <td>{booking.roomid?.roomNo || "N/A"}</td>
                    <td>{new Date(booking.checkin).toLocaleDateString()}</td>
                    <td>{new Date(booking.checkout).toLocaleDateString()}</td>
                    <td>
                      <span
                        className={`user-dashboard-status ${getStatusClass(
                          booking.bookingstatus
                        )}`}
                      >
                        {booking.bookingstatus}
                      </span>
                    </td>
                    <td>Rs {booking.totalamount}</td>
                    <td>
                     {booking.bookingstatus === "Pending" && booking.userid?._id === localStorage.getItem("userId") ? (
                        <button
                          className="cancel-btn"
                          onClick={() => handleCancelBooking(booking._id)}
                        >
                          Cancel
                        </button>
                      ) : (
                        <span className="no-action">—</span>
                      )}


                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {bookings.length > 0 && (
        <div className="user-dashboard-summary">
          <h4>Booking Summary</h4>
          <div className="summary-stats">
            <div className="stat-card">
              <span className="stat-number">{bookings.length}</span>
              <span className="stat-label">Total Bookings</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">
                {bookings.filter((b) => b.bookingstatus === "Confirmed").length}
              </span>
              <span className="stat-label">Confirmed</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">
                {bookings.filter((b) => b.bookingstatus === "Pending").length}
              </span>
              <span className="stat-label">Pending</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">
                Rs{" "}
                {bookings
                  .filter((b) => b.bookingstatus !== "Cancelled")
                  .reduce((sum, b) => sum + b.totalamount, 0)}
              </span>
              <span className="stat-label">Total Amount</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
