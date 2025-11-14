import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home"; // will come later
import MostVisited from "./pages/MostVisited"; 
import Favourite from "./pages/Favourite";
import AddPlace from "./pages/AddPlace";
import Review from "./pages/Review";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
        <Route path="/mostvisited" element={<MostVisited />} />
        <Route path="/favourite" element={<Favourite />} />
        <Route path="/addplace" element={<AddPlace />} />
        <Route path="/review/:placeId" element={<Review />} />
      </Routes>
    </Router>
  );
}

export default App;
