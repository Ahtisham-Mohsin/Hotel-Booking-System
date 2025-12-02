import React from "react";
import "./About.css";
import aboutImg from "../assets/about.webp";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="about">
      <div className="about-container">
        <div className="about-image">
          <img src={aboutImg} alt="Welcome to RoyalStay Hotels" />
        </div>

        <div className="about-content">
          <h2>Welcome to RoyalStay Hotels</h2>
          <p>
            <strong>RoyalStay Hotels</strong> brings you a chain of luxury hotels across
            major cities, where elegance meets comfort. Whether you're in Lahore,
            Karachi, or Islamabad, our hotels offer modern amenities and
            exceptional service for leisure and business travelers alike.
          </p>
          <p>
            With world-class hospitality, fine dining, and breathtaking interiors,
            RoyalStay ensures your experience is truly unforgettable wherever
            you stay.
          </p>
          <button className="about-btn" onClick={() => navigate("/login")}>
            Explore Hotels
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
