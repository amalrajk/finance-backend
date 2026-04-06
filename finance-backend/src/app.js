const express = require("express");
const mongoose = require("mongoose");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const recordRoutes = require("./routes/recordRoutes");

const app = express();

// ✅ Middleware
app.use(express.json());

// ✅ Debug middleware
app.use((req, res, next) => {
  console.log("Incoming request:", req.method, req.url);
  next();
});

// ✅ MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/financeDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// ✅ Route mounting
app.use("/auth", authRoutes);      // Authentication routes
app.use("/admin", userRoutes);     // Admin/user management routes
app.use("/records", recordRoutes); // Financial records routes

// ✅ Root & test routes
app.get("/", (req, res) => res.send("API running 🚀"));
app.get("/check", (req, res) => res.send("CHECK OK"));

// ✅ Start server (last)
app.listen(5000, () => console.log("Server running on port 5000"));