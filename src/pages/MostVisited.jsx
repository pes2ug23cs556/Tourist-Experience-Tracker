import React, { useState, useEffect } from "react";
import { FaChartLine, FaHome, FaHeart, FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./../assets/mostvisited.css";

function MostVisited() {
  const [places, setPlaces] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/most_visited")
      .then((res) => res.json())
      .then((data) => setPlaces(data))
      .catch((err) => console.error("Error fetching most visited:", err));
  }, []);

  return (
    <div className="mostvisited-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="nav-item" onClick={() => navigate("/Home")}>
          <FaHome /> <span>Home</span>
        </div>
        <div className="nav-item" onClick={() => navigate("/favourite")}>
          <FaHeart /> <span>Favourite Places</span>
        </div>
        <div className="nav-item active">
          <FaChartLine /> <span>Most Visited</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <h1 className="title">Most Visited Places</h1>

        <div className="visited-grid">
          {places.length === 0 ? (
            <p className="no-data">No data available</p>
          ) : (
            places.map((place) => (
              <div key={place.place_id} className="visited-card">
                <h3>{place.place_name}</h3>
                <p className="city">{place.city_name}</p>
                <p className="country">{place.country_name}</p>
                <div className="visits">
                  <FaStar className="star" />
                  <span>{place.visit_count} visits</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default MostVisited;
