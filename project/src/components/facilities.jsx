import React from "react";
import "./facilities.css";
import pool from "../assets/pool.jpg";
import restaurant from "../assets/restaurant.jpg";
import gym from "../assets/gym.webp";

const Facilities = () => {
  return (
    <div className="facility">
      <div className="facilityhea">
        <h2>Our Facilities</h2>
        <p>Enjoy premium facilities available across all RoyalStay Hotels</p>
      </div>

      <div className="facilityp">
        <div className="fcard">
          <img src={pool} alt="pool" />
          <div className="facility-info">
            <h3>Luxury Pool</h3>
          </div>
        </div>

        <div className="fcard">
          <img src={gym} alt="gym" />
          <div className="facility-info">
            <h3>Fitness Center</h3>
          </div>
        </div>

        <div className="fcard">
          <img src={restaurant} alt="restaurant" />
          <div className="facility-info">
            <h3>Fine Dining</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Facilities;
