import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { cityAPI } from "../services/apiService";
import "./hotels.css";
import lahoreImg from "../assets/hotel1.webp";
import karachiImg from "../assets/hotel2.webp";
import islamabadImg from "../assets/hotel3.webp";

const Hotels = () => {
  const navigate = useNavigate();
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCities();
  }, []);

  const fetchCities = async () => {
    try {
      const response = await cityAPI.getAll();
      if (response.success) {
        setCities(response.cities);
      }
    } catch (error) {
      console.error("Error fetching cities:", error);
      // Use default cities if API fails
      setCities([
        { _id: "1", cityname: "Lahore" },
        { _id: "2", cityname: "Karachi" },
        { _id: "3", cityname: "Islamabad" }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getCityImage = (cityName) => {
    switch (cityName.toLowerCase()) {
      case "lahore":
        return lahoreImg;
      case "karachi":
        return karachiImg;
      case "islamabad":
        return islamabadImg;
      default:
        return lahoreImg;
    }
  };

  if (loading) {
    return (
      <div className="hotels-page">
        <div className="hotels-header">
          <h2>Loading cities...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="hotels-page">
      <div className="hotels-header">
        <h2>Explore Our Hotels Across Cities</h2>
        <p>Select a city to see available hotels and book your stay</p>
      </div>

      <div className="cities-grid">
        {cities.map((city) => (
          <div key={city._id} className="city-card">
            <img src={getCityImage(city.cityname)} alt={city.cityname} />
            <div className="city-info">
              <h3>{city.cityname}</h3>
              <p>Explore luxurious stays in {city.cityname}.</p>
              <button onClick={() => navigate(`/hotels/${city.cityname.toLowerCase()}`)}>
                View Hotels
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hotels;