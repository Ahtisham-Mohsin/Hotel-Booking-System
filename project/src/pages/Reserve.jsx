import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { bookingAPI } from "../services/apiService";
import "./Reserve.css";

const Reserve = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { room, checkIn, checkOut } = location.state || {};

  const [guestname, setGuestname] = useState("");
  const [guestemail, setGuestemail] = useState("");
  const [guestnum, setGuestnum] = useState("");
  const [guestrequest, setGuestrequest] = useState("");
  const [loading, setLoading] = useState(false);

  const calculateTotalAmount = () => {
    if (!checkIn || !checkOut || !room) return 0;

    const checkinDate = new Date(checkIn);
    const checkoutDate = new Date(checkOut);
    const nights = Math.ceil((checkoutDate - checkinDate) / (1000 * 60 * 60 * 24));
    return nights * room.price;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const bookingData = {
        guestname,
        guestemail,
        guestnum,
        guestrequest: guestrequest || "No special requests",
        checkin: checkIn,
        checkout: checkOut,
        totalamount: calculateTotalAmount(),
        roomid: room._id,
        hotelid: room.hotelId,
        bookingstatus: "Pending",
      };

      console.log("Submitting booking data:", bookingData);

      const response = await bookingAPI.create(bookingData);

      if (response.success) {
        alert(
          " Booking Confirmed!\n\n Confirmation email sent to your email."
        );
        navigate("/UserDashboard");
      }
    } catch (error) {
      console.error("Booking error:", error);
      const errorMessage =
        error.response?.data?.message || "Failed to create booking. Please try again.";
      alert(`Booking Failed\n\n${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  if (!room || !checkIn || !checkOut) {
    return (
      <div className="reservation-page">
        <div className="invalid-booking">
          <h1>Invalid Booking Data</h1>
          <p style={{ textAlign: "center", padding: "20px" }}>
            Please go back and select a room with dates.
          </p>
          <button
            onClick={() => navigate("/hotels")}
            style={{
              padding: "10px 20px",
              backgroundColor: "#00bcd4",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              display: "block",
              margin: "20px auto",
              fontWeight: "bold",
            }}
          >
            Browse Hotels
          </button>
        </div>
      </div>
    );
  }

  const totalAmount = calculateTotalAmount();
  const nights = Math.ceil(
    (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="reservation-page">
      <div className="payment-notice">
        <h3>Payment Information</h3>
        <p className="notice-highlight"> No online payment required!</p>
        <div className="notice-details">
          <p>• Your booking will be confirmed immediately</p>
          <p>• Payment will be collected at the hotel during check-in</p>
          <p>• You can pay by cash or card at the hotel</p>
        </div>
      </div>

      <div className="booking-summary">
        <h1>Booking Summary</h1>
        <div className="summary-grid">
          <div className="summary-item"><strong>Hotel:</strong> {room.hotelName}</div>
          <div className="summary-item"><strong>Room Type:</strong> {room.roomType}</div>
          <div className="summary-item"><strong>Room No:</strong> {room.roomNo}</div>
          <div className="summary-item"><strong>Capacity:</strong> {room.capacity} guests</div>
          <div className="summary-item"><strong>Check-in:</strong> {new Date(checkIn).toLocaleDateString()}</div>
          <div className="summary-item"><strong>Check-out:</strong> {new Date(checkOut).toLocaleDateString()}</div>
          <div className="summary-item"><strong>Nights:</strong> {nights}</div>
          <div className="summary-item"><strong>Price per Night:</strong> Rs {room.price}</div>
          <div className="summary-item total">
            <strong>Total Amount (Pay at Hotel):</strong>
            <span className="total-amount">Rs {totalAmount}</span>
          </div>
        </div>
      </div>

      <form className="guest-details" onSubmit={handleSubmit}>
        <h1>Guest Details</h1>

        <label>Full Name: *</label>
        <input
          type="text"
          placeholder="Enter your full name"
          value={guestname}
          onChange={(e) => setGuestname(e.target.value)}
          required
          disabled={loading}
          minLength={3}
        />

        <label>Email: *</label>
        <input
          type="email"
          placeholder="Enter your email address"
          value={guestemail}
          onChange={(e) => setGuestemail(e.target.value)}
          required
          disabled={loading}
        />

        <label>Phone Number: *</label>
        <input
          type="tel"
          placeholder="Enter your phone number (e.g., 03001234567)"
          value={guestnum}
          onChange={(e) => setGuestnum(e.target.value)}
          required
          disabled={loading}
          pattern="[0-9]{10,15}"
          title="Please enter a valid phone number (10-15 digits)"
        />

        <label>Special Requests: (Optional)</label>
        <textarea
          placeholder="Any special requests or preferences?"
          value={guestrequest}
          onChange={(e) => setGuestrequest(e.target.value)}
          disabled={loading}
          rows={4}
        />

        <button type="submit" className="confirm-btn" disabled={loading}>
          {loading
            ? "Processing..."
            : `Confirm Booking - Pay Rs ${totalAmount} at Hotel`}
        </button>

        <p className="terms">
          By confirming, you agree to pay the total amount at the hotel during
          check-in. Cancellation policy applies.
        </p>
      </form>
    </div>
  );
};

export default Reserve;
