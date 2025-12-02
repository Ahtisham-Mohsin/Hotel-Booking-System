import React from "react";
import "./Hero.css";
import heroImg from "../assets/hero.jpg";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="hero-content">
        <h1>Find Your Perfect Stay</h1>
        <p>
          Explore luxury hotels across the city comfort, elegance, and hospitality await you.
        </p>

        <button
          className="btn-primary"
          onClick={() => navigate("/login")}
        >
         View Hotels
        </button>
      </div>
    </section>
  );
};

export default Hero;
