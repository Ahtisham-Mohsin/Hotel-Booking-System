import React from "react";
import "./features.css";
import Room1 from "../assets/room1.jpg";
import Room2 from "../assets/room2.webp";
import Room3 from "../assets/room3.jpg";
import { useNavigate } from "react-router-dom";

const FeaturedRooms = () => {
  const navigate = useNavigate();

  return (
    <div className="featured-rooms">
      <div className="sheader">
        <h2>Featured Rooms</h2>
        <p>Luxury & comfort available in all RoyalStay Hotels</p>
      </div>

      <div className="roomscont">
        <div className="roomcard">
          <img src={Room1} alt="Deluxe Room" />
          <div className="room-info">
            <h3>Deluxe Room</h3>
            {/* <p className="price">Rs 8,000</p>
            <button onClick={() => navigate("/login")}>View Hotels</button> */}
          </div>
        </div>

        <div className="roomcard">
          <img src={Room2} alt="Executive Suite" />
          <div className="room-info">
            <h3>Executive Suite</h3>
            {/* <p className="price">Rs 12,000</p>
            <button onClick={() => navigate("/login")}>View Hotels</button> */}
          </div>
        </div>

        <div className="roomcard">
          <img src={Room3} alt="Royal Suite" />
          <div className="room-info">
            <h3>Royal Suite</h3>
            {/* <p className="price">Rs 15,000</p>
            <button onClick={() => navigate("/hotels")}>View Hotels</button> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedRooms;
