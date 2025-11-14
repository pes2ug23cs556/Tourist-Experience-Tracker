import React, { useState } from "react";
import axios from "axios";
import { FaHome, FaHeart, FaChartLine } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./../assets/addplace.css";

const AddPlace = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    place_name: "",
    location: "",
    description: "",
    city_name: "",
    country: "",
    city_description: "",
    category_name: "",
    category_description: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/place/add", formData);
      setMessage(res.data.message);
      setFormData({
        place_name: "",
        location: "",
        description: "",
        city_name: "",
        country: "",
        city_description: "",
        category_name: "",
        category_description: "",
      });
    } catch (err) {
      setMessage(err.response?.data?.message || "Error adding place");
    }
  };

  return (
    <div className="addplace-layout">
      
      {/* ✅ Sidebar */}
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

      {/* ✅ Main Add Place Content */}
      <div className="addplace-container">
        <h2 className="addplace-title">Add a New Place</h2>

        <form className="addplace-form" onSubmit={handleSubmit}>
          <label>Place Name</label>
          <input name="place_name" value={formData.place_name} onChange={handleChange} required />

          <label>Location</label>
          <input name="location" value={formData.location} onChange={handleChange} required />

          <label>Place Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange} required />

          <label>City Name</label>
          <input name="city_name" value={formData.city_name} onChange={handleChange} required />

          <label>Country</label>
          <input name="country" value={formData.country} onChange={handleChange} required />

          <label>City Description</label>
          <textarea name="city_description" value={formData.city_description} onChange={handleChange} required />

          <label>Category Name</label>
          <input name="category_name" value={formData.category_name} onChange={handleChange} required />

          <label>Category Description</label>
          <textarea name="category_description" value={formData.category_description} onChange={handleChange} required />

          <button type="submit" className="addplace-btn">Add Place</button>
        </form>

        {message && <p className="addplace-message">{message}</p>}
      </div>
    </div>
  );
};

export default AddPlace;
