import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { hotelAPI, roomAPI } from "../services/apiService";
import "./lahore.css";

const IslamabadHotels = () => {
  const navigate = useNavigate();
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchIslamabadHotels();
  }, []);

  const fetchIslamabadHotels = async () => {
    setLoading(true);
    try {
      // Fetch hotels by city
      const hotelsResponse = await hotelAPI.getByCity("islamabad");
      
      if (hotelsResponse.success) {
        // Fetch all rooms
        const roomsResponse = await roomAPI.getAll();
        
        // Map hotels with their rooms
        const hotelsWithRooms = hotelsResponse.hotels.map((hotel) => {
          const hotelRooms = roomsResponse.rooms.filter(
            (room) => (room.hotelId?._id || room.hotelId) === hotel._id
          );
          return {
            ...hotel,
            rooms: hotelRooms,
          };
        });

        setHotels(hotelsWithRooms);
      }
    } catch (err) {
      console.error("Error fetching Islamabad hotels:", err);
      setError("Failed to load hotels. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (room, hotelName, hotelId) => {
    navigate("/booking", {
      state: {
        room: {
          ...room,
          hotelName,
          hotelId,
        },
      },
    });
  };

  if (loading) {
    return (
      <div className="lahore-hotels-page">
        <div className="loading-container">
          <p>Loading Islamabad hotels...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="lahore-hotels-page">
        <div className="error-container">
          <h2>Error</h2>
          <p>{error}</p>
          <button className="back-btn" onClick={() => navigate("/hotels")}>
            Back to Hotels
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="lahore-hotels-page">
      <button className="back-btn" onClick={() => navigate("/hotels")}>
        ← Back to Hotels
      </button>
      <h1 className="page-title">Hotels in Islamabad</h1>

      {hotels.length === 0 ? (
        <div className="no-hotels">
          <p>No hotels available in Islamabad at the moment.</p>
          <button className="back-btn" onClick={() => navigate("/hotels")}>
            Browse Other Cities
          </button>
        </div>
      ) : (
        hotels.map((hotel) => (
          <div key={hotel._id} className="hotel-card">
            <div className="hotel-header">
              <h2 className="hotel-name">{hotel.hotelname}</h2>
              <p className="hotel-address">{hotel.address}</p>
              <p className="hotel-phone">📞 {hotel.phoneno}</p>
            </div>

            {hotel.rooms.length === 0 ? (
              <div className="no-rooms">
                <p>No rooms available at this hotel.</p>
              </div>
            ) : (
              <div className="rooms-container">
                {hotel.rooms.map((room) => (
                  <div key={room._id} className="room-card">
                    <div className="room-badge">
                      {room.freeRooms > 0 ? (
                        <span className="available-badge">
                          {room.freeRooms} Available
                        </span>
                      ) : (
                        <span className="full-badge">Fully Booked</span>
                      )}
                    </div>
                    <h3 className="room-name">{room.roomType}</h3>
                    <div className="room-details">
                      <p>
                        <strong>Room No:</strong> {room.roomNo}
                      </p>
                      <p>
                        <strong>Capacity:</strong> {room.capacity} guests
                      </p>
                      <p>
                        <strong>Total Rooms:</strong> {room.totalRooms}
                      </p>
                    </div>
                    <p className="room-price">Rs {room.price} / night</p>
                    <button
                      className={`book-now-btn ${
                        room.freeRooms === 0 ? "disabled" : ""
                      }`}
                      onClick={() =>
                        room.freeRooms > 0 &&
                        handleViewDetails(room, hotel.hotelname, hotel._id)
                      }
                      disabled={room.freeRooms === 0}
                    >
                      {room.freeRooms > 0 ? "Book Now" : "Fully Booked"}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default IslamabadHotels;
