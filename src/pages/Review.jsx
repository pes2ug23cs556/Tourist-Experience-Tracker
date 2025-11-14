import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaHome, FaHeart, FaChartLine } from "react-icons/fa";
import "./../assets/review.css";

const Review = () => {
  const { placeId } = useParams();
  const navigate = useNavigate();
  const [place, setPlace] = useState(null);
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/place/${placeId}`)
      .then((res) => setPlace(res.data))
      .catch(() => console.log("Error fetching place details"));
  }, [placeId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!rating || !comment) {
      setMessage("⚠️ Please fill all fields.");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/review/add", {
        tourist_id: 1, // TEMP user
        place_id: placeId,
        rating,
        comment,
      });

      setMessage("✅ Review added successfully!");
      setRating("");
      setComment("");

      setTimeout(() => navigate("/home"), 1500);
    } catch (err) {
      setMessage("❌ Error adding review.");
    }
  };

  return (
    <div className="review-layout">
      {/* ✅ Sidebar (Same as Home) */}
      <div className="sidebar">
        <div className="nav-item" onClick={() => navigate("/Home")}>
          <FaHome /> <span>Home</span>
        </div>
        <div className="nav-item" onClick={() => navigate("/favourite")}>
          <FaHeart /> <span>Favourite Places</span>
        </div>
        <div className="nav-item" onClick={() => navigate("/mostvisited")}>
          <FaChartLine /> <span>Most Visited</span>
        </div>
      </div>

      {/* ✅ Main Review Section */}
      <div className="review-container">
        {place && (
          <div className="place-info">
            <h2>{place.place_name}</h2>
            <p className="loc">{place.location}</p>
            <p className="desc">{place.description}</p>
          </div>
        )}

        <form className="review-form" onSubmit={handleSubmit}>
          <label>Rating (1 - 5)</label>
          <input
            type="number"
            min="1"
            max="5"
            step="0.1"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            required
          />

          <label>Comment</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
          ></textarea>

          <button type="submit">Submit Review</button>
        </form>

        {message && <div className="review-message">{message}</div>}
      </div>
    </div>
  );
};

export default Review;
