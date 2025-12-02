import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { userAPI, hotelAPI, roomAPI, bookingAPI, authAPI } from "../services/apiService";
import "./ReceptionistDashboard.css";

const ReceptionistDashboard = () => {
  const navigate = useNavigate();

  const [hotel, setHotel] = useState({});
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingRoom, setEditingRoom] = useState(null);
  const [roomFormData, setRoomFormData] = useState({});

  useEffect(() => {
    fetchReceptionistData();
  }, []);

  const fetchReceptionistData = async () => {
    setLoading(true);
    try {
      const userId = localStorage.getItem("userId");

      const userResponse = await userAPI.getById(userId);
      const assignedHotelId = userResponse.user.hotel?._id || userResponse.user.hotel;

      if (!assignedHotelId) {
        setError("No hotel assigned to this receptionist.");
        setLoading(false);
        return;
      }

      const hotelResponse = await hotelAPI.getById(assignedHotelId);
      setHotel(hotelResponse.hotel);

      const roomsResponse = await roomAPI.getAll();
      const hotelRooms = roomsResponse.rooms.filter(
        (room) => (room.hotelId?._id || room.hotelId) === assignedHotelId
      );
      setRooms(hotelRooms);

      const bookingsResponse = await bookingAPI.getAll();
      const hotelBookings = bookingsResponse.bookings.filter(
        (booking) => (booking.hotelid?._id || booking.hotelid) === assignedHotelId
      );
      setBookings(hotelBookings);

    } catch (err) {
      console.error("Error fetching receptionist data:", err);
      setError("Failed to load dashboard data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authAPI.logout();
    navigate("/");
  };

  const handleRoomEdit = (room) => {
    setEditingRoom(room._id);
    setRoomFormData({
      freeRooms: room.freeRooms,
      totalRooms: room.totalRooms,
      price: room.price,
    });
  };

  const handleRoomUpdate = async (roomId) => {
    try {
      const response = await roomAPI.update(roomId, roomFormData);

      if (response.success) {
        alert("Room updated successfully!");
        setEditingRoom(null);
        fetchReceptionistData();
      }
    } catch (err) {
      console.error("Error updating room:", err);
      alert("Failed to update room. Please try again.");
    }
  };

  const handleStatusChange = async (bookingId, newStatus) => {
    try {
      const response = await bookingAPI.update(bookingId, { bookingstatus: newStatus });

      if (response.success) {
        alert(`Booking status updated to ${newStatus}!`);
        fetchReceptionistData();
      }
    } catch (err) {
      console.error("Error updating booking status:", err);
      alert("Failed to update booking status. Please try again.");
    }
  };

  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case "confirmed":
        return "confirmed";
      case "pending":
        return "pending";
      case "cancelled":
        return "cancelled";
      default:
        return "";
    }
  };

  const calculateAvailableRooms = () => rooms.reduce((sum, room) => sum + room.freeRooms, 0);
  const calculateTotalRooms = () => rooms.reduce((sum, room) => sum + room.totalRooms, 0);

  return (
    <div className="receptionist-dashboard">
      {/* Local spinner overlay */}
      {loading && (
        <div className="loading-container-overlay">
          <p>Loading dashboard...</p>
        </div>
      )}

      {error && (
        <div className="error-container">
          <h2>Error</h2>
          <p>{error}</p>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="receptionist-header">
            <h1>Receptionist Dashboard</h1>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>

          <div className="hotel-info">
            <h2>{hotel.hotelname}</h2>
            <p><strong>Address:</strong> {hotel.address}</p>
            <p><strong>City:</strong> {hotel.cityId?.cityname || "N/A"}</p>
            <p><strong>Phone:</strong> {hotel.phoneno}</p>
            <div className="hotel-stats">
              <div className="stat">
                <span className="stat-number">{calculateTotalRooms()}</span>
                <span className="stat-label">Total Rooms</span>
              </div>
              <div className="stat">
                <span className="stat-number">{calculateAvailableRooms()}</span>
                <span className="stat-label">Available Rooms</span>
              </div>
              <div className="stat">
                <span className="stat-number">{bookings.length}</span>
                <span className="stat-label">Total Bookings</span>
              </div>
            </div>
          </div>

          {/* Rooms Section */}
          <div className="dashboard-section">
            <h3>Rooms Management</h3>
            <div className="table-wrapper">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Room No</th>
                    <th>Type</th>
                    <th>Total Rooms</th>
                    <th>Free Rooms</th>
                    <th>Price (Rs)</th>
                    <th>Capacity</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {rooms.length === 0 ? (
                    <tr>
                      <td colSpan="7" style={{ textAlign: "center", padding: "20px" }}>
                        No rooms available for this hotel.
                      </td>
                    </tr>
                  ) : (
                    rooms.map((room) => (
                      <tr key={room._id}>
                        <td>{room.roomNo}</td>
                        <td>{room.roomType}</td>
                        <td>
                          {editingRoom === room._id ? (
                            <input
                              type="number"
                              value={roomFormData.totalRooms}
                              onChange={(e) =>
                                setRoomFormData({ ...roomFormData, totalRooms: parseInt(e.target.value) })
                              }
                              min="0"
                            />
                          ) : (
                            room.totalRooms
                          )}
                        </td>
                        <td>
                          {editingRoom === room._id ? (
                            <input
                              type="number"
                              value={roomFormData.freeRooms}
                              onChange={(e) =>
                                setRoomFormData({ ...roomFormData, freeRooms: parseInt(e.target.value) })
                              }
                              min="0"
                              max={roomFormData.totalRooms}
                            />
                          ) : room.freeRooms > 0 ? (
                            <span className="available">{room.freeRooms}</span>
                          ) : (
                            <span className="full">Full</span>
                          )}
                        </td>
                        <td>
                          {editingRoom === room._id ? (
                            <input
                              type="number"
                              value={roomFormData.price}
                              onChange={(e) =>
                                setRoomFormData({ ...roomFormData, price: parseInt(e.target.value) })
                              }
                              min="0"
                            />
                          ) : (
                            room.price
                          )}
                        </td>
                        <td>{room.capacity} guests</td>
                        <td>
                          {editingRoom === room._id ? (
                            <>
                              <button className="action-btn confirm" onClick={() => handleRoomUpdate(room._id)}>Save</button>
                              <button className="action-btn cancel" onClick={() => setEditingRoom(null)}>Cancel</button>
                            </>
                          ) : (
                            <button className="action-btn edit" onClick={() => handleRoomEdit(room)}>Edit</button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bookings Section */}
          <div className="dashboard-section">
            <h3>Bookings Management</h3>
            <div className="table-wrapper">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Guest Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Room</th>
                    <th>Check-in</th>
                    <th>Check-out</th>
                    <th>Status</th>
                    <th>Amount (Rs)</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.length === 0 ? (
                    <tr>
                      <td colSpan="9" style={{ textAlign: "center", padding: "20px" }}>No bookings available.</td>
                    </tr>
                  ) : (
                    bookings.map((booking) => (
                      <tr key={booking._id}>
                        <td>{booking.guestname}</td>
                        <td>{booking.guestemail}</td>
                        <td>{booking.guestnum}</td>
                        <td>{booking.roomid?.roomNo || "N/A"}</td>
                        <td>{new Date(booking.checkin).toLocaleDateString()}</td>
                        <td>{new Date(booking.checkout).toLocaleDateString()}</td>
                        <td><span className={getStatusClass(booking.bookingstatus)}>{booking.bookingstatus}</span></td>
                        <td>{booking.totalamount}</td>
                        <td>
                          {booking.bookingstatus === "Pending" ? (
                            <>
                              <button className="action-btn confirm" onClick={() => handleStatusChange(booking._id, "Confirmed")}>Confirm</button>
                              <button className="action-btn cancel" onClick={() => handleStatusChange(booking._id, "Cancelled")}>Cancel</button>
                            </>
                          ) : (
                            <button className="action-btn reset" onClick={() => handleStatusChange(booking._id, "Pending")}>Reset to Pending</button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ReceptionistDashboard;
