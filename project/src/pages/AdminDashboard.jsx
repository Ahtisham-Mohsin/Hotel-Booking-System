
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { userAPI, hotelAPI, cityAPI, roomAPI, bookingAPI, authAPI } from "../services/apiService";
import "./AdminDashboard.css";

const tabs = ["Users", "Hotels", "Cities", "Rooms", "Bookings"];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Users");
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    Users: [],
    Hotels: [],
    Cities: [],
    Rooms: [],
    Bookings: [],
  });
  const [cities, setCities] = useState([]);
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  useEffect(() => {
    fetchCities();
    fetchHotels();
  }, []);

  const fetchCities = async () => {
    try {
      const response = await cityAPI.getAll();
      if (response.success) {
        setCities(response.cities);
      }
    } catch (error) {
      console.error("Error fetching cities:", error);
    }
  };

  const fetchHotels = async () => {
    try {
      const response = await hotelAPI.getAll();
      if (response.success) {
        setHotels(response.hotels);
      }
    } catch (error) {
      console.error("Error fetching hotels:", error);
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      let response;
      switch (activeTab) {
        case "Users":
          response = await userAPI.getAll();
          setData(prev => ({ ...prev, Users: response.users || [] }));
          break;
        case "Hotels":
          response = await hotelAPI.getAll();
          setData(prev => ({ ...prev, Hotels: response.hotels || [] }));
          break;
        case "Cities":
          response = await cityAPI.getAll();
          setData(prev => ({ ...prev, Cities: response.cities || [] }));
          break;
        case "Rooms":
          response = await roomAPI.getAll();
          setData(prev => ({ ...prev, Rooms: response.rooms || [] }));
          break;
        case "Bookings":
          response = await bookingAPI.getAll();
          setData(prev => ({ ...prev, Bookings: response.bookings || [] }));
          break;
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      alert(error.response?.data?.message || "Error fetching data");
    } finally {
      setLoading(false);
    }
  };

  const openAddModal = () => {
    setFormData({});
    setEditingId(null);
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    const editData = { ...item };
    if (activeTab === "Hotels" && item.cityId) {
      editData.cityId = item.cityId._id || item.cityId;
    }
    if (activeTab === "Rooms" && item.hotelId) {
      editData.hotelId = item.hotelId._id || item.hotelId;
    }
    if (activeTab === "Users" && item.hotel) {
      editData.hotel = item.hotel._id || item.hotel;
    }
    setFormData(editData);
    setEditingId(item._id || item.id);
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let response;
      const apiData = { ...formData };

        if (activeTab === "Hotels") {
          apiData.hotelname = apiData.hotelname;
          apiData.phoneno = apiData.phoneno.toString();
          apiData.address = apiData.address;
          apiData.cityId = apiData.cityId;


      }

      if (editingId) {
        switch (activeTab) {
          case "Users":
            response = await userAPI.update(editingId, apiData);
            break;
          case "Hotels":
            response = await hotelAPI.update(editingId, apiData);
            break;
          case "Cities":
            response = await cityAPI.update(editingId, apiData);
            break;
          case "Rooms":
            response = await roomAPI.update(editingId, apiData);
            break;
          case "Bookings":
            response = await bookingAPI.update(editingId, apiData);
            break;
        }
      } else {
        switch (activeTab) {
          case "Users":
            response = await userAPI.create(apiData);
            break;
          case "Hotels":
            response = await hotelAPI.create(apiData);
            break;
          case "Cities":
            response = await cityAPI.create(apiData);
            break;
          case "Rooms":
            response = await roomAPI.create(apiData);
            break;
        }
      }

      if (response.success) {
        alert(editingId ? "Updated successfully!" : "Created successfully!");
        setModalOpen(false);
        setFormData({});
        setEditingId(null);
        fetchData();
        if (activeTab === "Cities") fetchCities();
        if (activeTab === "Hotels") fetchHotels();
      }
    } catch (error) {
      console.error("Error saving:", error);
      alert(error.response?.data?.message || "Error saving data");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;

    setLoading(true);
    try {
      let response;
      switch (activeTab) {
        case "Users":
          response = await userAPI.delete(id);
          break;
        case "Hotels":
          response = await hotelAPI.delete(id);
          break;
        case "Cities":
          response = await cityAPI.delete(id);
          break;
        case "Rooms":
          response = await roomAPI.delete(id);
          break;
        case "Bookings":
          response = await bookingAPI.delete(id);
          break;
      }

      if (response.success) {
        alert("Deleted successfully!");
        fetchData();
        if (activeTab === "Cities") fetchCities();
        if (activeTab === "Hotels") fetchHotels();
      }
    } catch (error) {
      console.error("Error deleting:", error);
      alert(error.response?.data?.message || "Error deleting data");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authAPI.logout();
    navigate("/");
  };

  const renderTable = () => {
    const currentData = data[activeTab];
    if (loading) return <p>Loading...</p>;
    if (!currentData?.length) return <p>No data available</p>;

    let displayData = currentData.map(item => {
      const row = {};
      switch (activeTab) {
        case "Users":
          row._id = item._id;
          row.name = item.name;
          row.email = item.email;
          row.role = item.role;
          row.hotel = item.hotel?.hotelname || "N/A";
          break;
        case "Hotels":
          row._id = item._id;
          row.name = item.hotelname;
          row.city = item.cityId?.cityname || "N/A";
          row.address = item.address;
          row.phone = item.phoneno;
          break;
        case "Cities":
          row._id = item._id;
          row.cityname = item.cityname;
          break;
        case "Rooms":
          row._id = item._id;
          row.roomNo = item.roomNo;
          row.type = item.roomType;
          row.hotel = item.hotelId?.hotelname || "N/A";
          row.totalRooms = item.totalRooms;
          row.freeRooms = item.freeRooms;
          row.price = `Rs ${item.price}`;
          break;
        case "Bookings":
          row._id = item._id;
          row.guest = item.guestname;
          row.email = item.guestemail;
          row.hotel = item.hotelid?.hotelname || "N/A";
          row.room = item.roomid?.roomNo || "N/A";
          row.checkin = new Date(item.checkin).toLocaleDateString();
          row.checkout = new Date(item.checkout).toLocaleDateString();
          row.status = item.bookingstatus;
          row.amount = `Rs ${item.totalamount}`;
          break;
      }
      return row;
    });

    const headers = displayData.length > 0 ? Object.keys(displayData[0]).filter(h => h !== '_id') : [];

    return (
      <table className="dashboard-table">
        <thead>
          <tr>
            {headers.map(h => (
              <th key={h}>{h.charAt(0).toUpperCase() + h.slice(1)}</th>
            ))}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {displayData.map((row, idx) => {
            const originalItem = currentData[idx];
            return (
              <tr key={row._id}>
                {headers.map(h => (
                  <td key={h}>{row[h]}</td>
                ))}
                <td>
                  <button className="action-btn edit" onClick={() => openEditModal(originalItem)}>
                    Edit
                  </button>
                  <button className="action-btn delete" onClick={() => handleDelete(row._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    );
  };

  const renderFormFields = () => {
    switch (activeTab) {
      case "Users":
        return (
          <>
            <input
              type="text"
              placeholder="Name"
              value={formData.name || ""}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email || ""}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
              required
            />
            {!editingId && (
              <input
                type="password"
                placeholder="Password (min 8 chars)"
                value={formData.password || ""}
                onChange={e => setFormData({ ...formData, password: e.target.value })}
                required
              />
            )}
            <select
              value={formData.role || "user"}
              onChange={e => setFormData({ ...formData, role: e.target.value })}
              required
            >
              <option value="user">User</option>
              <option value="receptionist">Receptionist</option>
              <option value="admin">Admin</option>
            </select>
            {formData.role === "receptionist" && (
              <select
                value={formData.hotel || ""}
                onChange={e => setFormData({ ...formData, hotel: e.target.value })}
                required
              >
                <option value="">Select Hotel</option>
                {hotels.map(h => (
                  <option key={h._id} value={h._id}>{h.hotelname}</option>
                ))}
              </select>
            )}
          </>
        );
      case "Hotels":
        return (
          <>
            <input
              type="text"
              placeholder="Hotel Name"
              value={formData.hotelname || ""}
              onChange={e => setFormData({ ...formData, hotelname: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Address"
              value={formData.address || ""}
              onChange={e => setFormData({ ...formData, address: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="Phone Number"
              value={formData.phoneno || ""}
              onChange={e => setFormData({ ...formData, phoneno: e.target.value })}
              required
            />
            <select
              value={formData.cityId || ""}
              onChange={e => setFormData({ ...formData, cityId: e.target.value })}
              required
            >
              <option value="">Select City</option>
              {cities.map(c => (
                <option key={c._id} value={c._id}>{c.cityname}</option>
              ))}
            </select>
          </>
        );
      case "Cities":
        return (
          <select
            value={formData.cityname || ""}
            onChange={e => setFormData({ ...formData, cityname: e.target.value })}
            required
          >
            <option value="">Select City</option>
            <option value="Lahore">Lahore</option>
            <option value="Karachi">Karachi</option>
            <option value="Islamabad">Islamabad</option>
          </select>
        );
      case "Rooms":
        return (
          <>
            <input
              type="text"
              placeholder="Room No"
              value={formData.roomNo || ""}
              onChange={e => setFormData({ ...formData, roomNo: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Room Type (e.g., Deluxe, Suite)"
              value={formData.roomType || ""}
              onChange={e => setFormData({ ...formData, roomType: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="Total Rooms"
              value={formData.totalRooms || ""}
              onChange={e => setFormData({ ...formData, totalRooms: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="Free Rooms"
              value={formData.freeRooms || ""}
              onChange={e => setFormData({ ...formData, freeRooms: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="Capacity (guests)"
              value={formData.capacity || ""}
              onChange={e => setFormData({ ...formData, capacity: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="Price"
              value={formData.price || ""}
              onChange={e => setFormData({ ...formData, price: e.target.value })}
              required
            />
            <select
              value={formData.hotelId || ""}
              onChange={e => setFormData({ ...formData, hotelId: e.target.value })}
              required
            >
              <option value="">Select Hotel</option>
              {hotels.map(h => (
                <option key={h._id} value={h._id}>{h.hotelname}</option>
              ))}
            </select>
          </>
        );
      case "Bookings":
        return editingId ? (
          <select
            value={formData.bookingstatus || ""}
            onChange={e => setFormData({ ...formData, bookingstatus: e.target.value })}
            required
          >
            <option value="">Select Status</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        ) : (
          <p className="no-add">Bookings are created by users only.</p>
        );
      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="tabs">
        {tabs.map(tab => (
          <button
            key={tab}
            className={activeTab === tab ? "tab active" : "tab"}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="add-btn-container">
        {activeTab !== "Bookings" && (
          <button className="add-btn" onClick={openAddModal} disabled={loading}>
            + Add New {activeTab.slice(0, -1)}
          </button>
        )}
      </div>

      <div className="dashboard-content">{renderTable()}</div>

      {modalOpen && (
        <div className="modal">
          <div className="modal-content">
            <h3>{editingId ? "Edit" : "Add New"} {activeTab.slice(0, -1)}</h3>
            <form onSubmit={handleSubmit} className="modal-form">
              {renderFormFields()}
              {activeTab !== "Bookings" || editingId ? (
                <div className="modal-actions">
                  <button type="submit" className="add-btn" disabled={loading}>
                    {loading ? "Saving..." : editingId ? "Update" : "Add"}
                  </button>
                  <button 
                    type="button" 
                    className="delete" 
                    onClick={() => setModalOpen(false)}
                    disabled={loading}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button 
                  type="button" 
                  className="delete" 
                  onClick={() => setModalOpen(false)}
                >
                  Close
                </button>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;