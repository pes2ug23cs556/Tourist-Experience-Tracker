import express from "express";
import mysql from "mysql2";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "6362@Prajju",
  database: "touristexperiencetracker",
  port: 3306,
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL Database");
  }
});

// --- Signup (updated with name, email, password, country) ---
app.post("/api/tourist/signup", (req, res) => {
  const { name, email, password, country } = req.body;

  if (!name || !email || !password || !country) {
    return res.status(400).json({ message: "All fields are required" });
  }

  db.query("SELECT * FROM tourist WHERE email = ?", [email], (err, result) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (result.length > 0) {
      return res.status(400).json({ message: "User already exists" });
    }

    // ✅ tourist_id auto-increments automatically
    const sql =
      "INSERT INTO tourist (name, email, password, country) VALUES (?, ?, ?, ?)";
    db.query(sql, [name, email, password, country], (err2) => {
      if (err2) {
        console.error("Insert error:", err2);
        return res.status(500).json({ message: "Insert failed" });
      }
      res.status(200).json({ message: "Signup successful!" });
    });
  });
});



// --- Login ---
app.post("/api/tourist/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM tourist WHERE email = ? AND password = ?",
    [email, password],
    (err, result) => {
      if (err) return res.status(500).json({ message: "DB Error" });
      if (result.length === 0)
        return res.status(400).json({ message: "Invalid credentials" });
      res.status(200).json({ message: "Login successful" });
    }
  );
});

// ✅ Get all places (for suggestions)
app.get("/api/place", (req, res) => {
  const sql = "SELECT * FROM place";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("❌ Error fetching all places:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json(results);
  });
});

// ✅ Search for place by name (using correct column)
app.get("/api/place/search", (req, res) => {
  const search = req.query.name;

  if (!search) {
    return res.status(400).json({ message: "Search term required" });
  }

  // Use correct column name: place_name
  const sql = "SELECT * FROM place WHERE place_name LIKE ?";
  db.query(sql, [`%${search}%`], (err, rows) => {
    if (err) {
      console.error("Error fetching places:", err);
      return res.status(500).json({ message: "Database error" });
    }

    if (rows.length === 0) {
      return res.status(404).json([]);
    }

    res.json(rows);
  });
});

// ✅ Get Most Visited Places
app.get("/api/most_visited", (req, res) => {
  const sql = "SELECT place_id, place_name, city_name, country, visit_count FROM most_visited_place ORDER BY visit_count DESC";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("❌ Error fetching most visited places:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json(results);
  });
});

// ✅ Add New Place + City + Category
app.post("/api/place/add", (req, res) => {
  const { place_name, location, description, city_name, country, city_description, category_name, category_description } = req.body;

  if (!place_name || !location || !description || !city_name || !country || !city_description || !category_name || !category_description) {
    return res.status(400).json({ message: "All fields are required" });
  }

  // 1️⃣ Insert City
  const cityQuery = "INSERT INTO city (city_name, country, description) VALUES (?, ?, ?)";
  db.query(cityQuery, [city_name, country, city_description], (err, cityResult) => {
    if (err) return res.status(500).json({ message: "Error adding city" });

    const city_id = cityResult.insertId;

    // 2️⃣ Insert Category
    const categoryQuery = "INSERT INTO category (category_name, description) VALUES (?, ?)";
    db.query(categoryQuery, [category_name, category_description], (err2, catResult) => {
      if (err2) return res.status(500).json({ message: "Error adding category" });

      const category_id = catResult.insertId;

      // 3️⃣ Insert Place with city & category IDs
      const placeQuery = "INSERT INTO place (place_name, location, description, city_id, category_id) VALUES (?, ?, ?, ?, ?)";
      db.query(placeQuery, [place_name, location, description, city_id, category_id], (err3) => {
        if (err3) return res.status(500).json({ message: "Error adding place" });

        res.status(200).json({ message: "✅ Place, City & Category added successfully!" });
      });
    });
  });
});

//review section
app.get("/api/place/:id", (req, res) => {
  const sql = "SELECT * FROM place WHERE place_id = ?";
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ message: "DB error" });
    res.json(result[0]);
  });
});

app.post("/api/review/add", (req, res) => {
  const { tourist_id, place_id, rating, comment } = req.body;

  const sql =
    "INSERT INTO review (tourist_id, place_id, review_date, rating, comment) VALUES (?, ?, CURDATE(), ?, ?)";

  db.query(sql, [tourist_id, place_id, rating, comment], (err) => {
    if (err) return res.status(500).json({ message: "Insert failed" });

    res.json({ message: "Review Added Successfully ✅" });
  });
});



// Start the server
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
