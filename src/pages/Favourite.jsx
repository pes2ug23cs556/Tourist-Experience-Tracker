import React, { useEffect, useState } from "react";
import { FaHome, FaHeart, FaChartLine, FaStar, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./../assets/favourite.css";

function Favourite() {
  const [favourites, setFavourites] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favourites")) || [];
    setFavourites(favs);
  }, []);

  const handleDelete = (placeId) => {
    const updatedFavourites = favourites.filter(
      (place) => place.place_id !== placeId
    );
    setFavourites(updatedFavourites);
    localStorage.setItem("favourites", JSON.stringify(updatedFavourites));

    // Show success message
    setMessage("✅ Place removed from favourites successfully!");
    setTimeout(() => setMessage(""), 2500);
  };

  return (
    <div className="home-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="nav-item" onClick={() => navigate("/home")}>
          <FaHome /> <span>Home</span>
        </div>
        <div className="nav-item active">
          <FaHeart /> <span>Favourite Places</span>
        </div>
        <div className="nav-item" onClick={() => navigate("/mostvisited")}>
          <FaChartLine /> <span>Most Visited</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <h1 className="title">Your Favourite Places ❤️</h1>

        {favourites.length === 0 ? (
          <p className="no-fav">No favourites added yet!</p>
        ) : (
          <div className="places-grid">
            {favourites.map((place) => (
              <div key={place.place_id} className="place-card">
                <h3>{place.place_name}</h3>
                <p className="city">{place.location}</p>
                <p className="desc">{place.description}</p>
                <div className="rating">
                  <FaStar className="star" />{" "}
                  {place.rating
                    ? parseFloat(place.rating).toFixed(2)
                    : "No rating"}
                </div>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(place.place_id)}
                >
                  <FaTrash /> Remove
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Success Message */}
        {message && <div className="success-message">{message}</div>}
      </div>
    </div>
  );
}

export default Favourite;
