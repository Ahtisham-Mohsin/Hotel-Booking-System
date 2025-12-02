import React, { useState } from "react";
import "./Booking.css";
import { useNavigate, useLocation } from "react-router-dom";

const Booking = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const roomFromState = location.state?.room;

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [checked, setChecked] = useState(false);

  // Get today's date in YYYY-MM-DD format for min attribute
  const today = new Date().toISOString().split('T')[0];

  const handleCheckAvailability = () => {
    if (!checkIn || !checkOut) {
      alert("Please select both check-in and check-out dates.");
      return;
    }

    // Validate dates
    const checkinDate = new Date(checkIn);
    const checkoutDate = new Date(checkOut);
    const todayDate = new Date(today);

    if (checkinDate < todayDate) {
      alert("Check-in date cannot be in the past.");
      return;
    }

    if (checkoutDate <= checkinDate) {
      alert("Check-out date must be after check-in date.");
      return;
    }

    setChecked(true);
  };

  const handleReserve = () => {
    if (!roomFromState) {
      alert("Room information is missing. Please select a room from the hotels page.");
      return;
    }

    navigate("/reserve", {
      state: {
        room: roomFromState,
        checkIn,
        checkOut,
      },
    });
  };

  return (
    <>
      <div className="booking">
        <div className="left">
          <p>I WOULD LIKE TO BOOK A ROOM:</p>
        </div>

        <div className="group">
          <p>Check In</p>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            min={today}
          />
        </div>

        <div className="group">
          <p>Check Out</p>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            min={checkIn || today}
          />
        </div>

        <button type="button" className="btn" onClick={handleCheckAvailability}>
          Check Availability
        </button>
      </div>

      {checked && roomFromState && (
        <div className="available-rooms">
          <h1>Available Room</h1>
          <div className="room-info-card">
            <h2>{roomFromState.roomType}</h2>
            <div className="room-details-grid">
              <div className="detail-item">
                <strong>Hotel:</strong> {roomFromState.hotelName}
              </div>
              <div className="detail-item">
                <strong>Room No:</strong> {roomFromState.roomNo}
              </div>
              <div className="detail-item">
                <strong>Capacity:</strong> {roomFromState.capacity} guests
              </div>
              <div className="detail-item">
                <strong>Available Rooms:</strong> {roomFromState.freeRooms}
              </div>
              <div className="detail-item">
                <strong>Price per Night:</strong> Rs {roomFromState.price}
              </div>
              <div className="detail-item">
                <strong>Total Nights:</strong>{" "}
                {Math.ceil(
                  (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)
                )}
              </div>
              <div className="detail-item total-price">
                <strong>Total Amount:</strong> Rs{" "}
                {Math.ceil(
                  (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)
                ) * roomFromState.price}
              </div>
            </div>
            <button className="reserve-btn" onClick={handleReserve}>
              Proceed to Reserve
            </button>
          </div>
        </div>
      )}

      {checked && !roomFromState && (
        <div className="available-rooms">
          <h1>No Room Selected</h1>
          <p className="error-text">
            Please select a room from the hotels page first.
          </p>
          <button
            className="btn"
            onClick={() => navigate("/hotels")}
            style={{ marginTop: "20px" }}
          >
            Browse Hotels
          </button>
        </div>
      )}
    </>
  );
};

export default Booking;