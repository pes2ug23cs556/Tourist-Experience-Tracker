import React, { useState, useEffect } from "react";
import { FaHome, FaHeart, FaChartLine, FaPlus, FaSearch, FaStar } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import "./../assets/home.css";

function Home() {
  const [places, setPlaces] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [noResultsMessage, setNoResultsMessage] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const logoutMessage = location.state?.loggedOut ? "✅ Logged out successfully!" : "";

  useEffect(() => {
    fetch("http://localhost:5000/api/place")
      .then((res) => res.json())
      .then((data) => setPlaces(data))
      .catch((err) => console.error("Error fetching places:", err));
  }, []);

  const handleSearch = async () => {
    if (!search.trim()) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/place/search?name=${encodeURIComponent(search)}`
      );
      const data = await res.json();

      if (res.ok && data.length > 0) {
        setPlaces(data);
        setNoResultsMessage("");
      } else {
        setPlaces([]);
        setNoResultsMessage("😔 No places found for your search. Try something else!");
      }
    } catch (error) {
      setNoResultsMessage("⚠️ There was an error fetching places. Please try again.");
    }
  };

  const handleReview = (placeId) => {
    navigate(`/review/${placeId}`);
  };

  const handleAddFavourite = (place) => {
    const existing = JSON.parse(localStorage.getItem("favourites")) || [];
    const alreadyAdded = existing.find((p) => p.place_id === place.place_id);

    if (alreadyAdded) {
      setMessage(`💖 ${place.place_name} is already in your favourites!`);
      setTimeout(() => setMessage(""), 3000);
      return;
    }

    const updated = [...existing, place];
    localStorage.setItem("favourites", JSON.stringify(updated));
    setMessage(`✅ ${place.place_name} added to favourites!`);
    setTimeout(() => setMessage(""), 3000);
  };

  const isFavourite = (placeId) => {
    const favs = JSON.parse(localStorage.getItem("favourites")) || [];
    return favs.some((p) => p.place_id === placeId);
  };

  return (
    <div className="home-container">
      <div className="sidebar">
        <div className="nav-item active">
          <FaHome /> <span>Home</span>
        </div>
        <div className="nav-item" onClick={() => navigate("/favourite")}>
          <FaHeart /> <span>Favourite Places</span>
        </div>
        <div className="nav-item" onClick={() => navigate("/mostvisited")}>
          <FaChartLine /> <span>Most Visited</span>
        </div>
      </div>

      <div className="main-content">

        {/* ✅ Page Header with Logout */}
        <div className="header-bar">
          <h1 className="title center-title">TouristExperienceTracker</h1>
          <button
            className="logout-btn"
            onClick={() => navigate("/login", { state: { loggedOut: true } })}
          >
            Logout
          </button>
        </div>


        {logoutMessage && <p className="logout-success">{logoutMessage}</p>}
        {noResultsMessage && <p className="no-results">{noResultsMessage}</p>}

        <div className="search-bar">
          <input
            type="text"
            placeholder="Search for places..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <button onClick={handleSearch}>
            <FaSearch />
          </button>
          <button className="add-btn" onClick={() => navigate("/addplace")}>
            <FaPlus /> Add Place
          </button>
        </div>

        <div className="places-grid">
          {places.map((place) => {
            const favourite = isFavourite(place.place_id);
            return (
              <div key={place.place_id} className="place-card">
                <h3>{place.place_name}</h3>
                <p className="city">{place.location}</p>
                <p className="desc">{place.description}</p>
                <div className="rating">
                  <FaStar className="star" />{" "}
                  {place.rating ? parseFloat(place.rating).toFixed(2) : "No rating"}
                </div>
                <div className="actions">
                  <button
                    className={`like-btn ${favourite ? "liked" : ""}`}
                    onClick={() => handleAddFavourite(place)}
                  >
                    <FaHeart />
                  </button>
                  <button className="review-btn" onClick={() => handleReview(place.place_id)}>
                    Write Review
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {message && <div className="bottom-message">{message}</div>}
    </div>
  );
}

export default Home;
