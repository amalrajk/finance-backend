const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

// Import both register and login
const { register, login } = require("../controllers/authController");

// ✅ TEST route
router.get("/test", (req, res) => {
  res.send("Auth working ✅");
});

// ✅ REGISTER route
router.post("/register", register);

// ✅ LOGIN route
router.post("/login", login);

// Logout route
router.post("/logout", auth, (req, res) => {
  // On JWT, we can't really destroy it server-side without a blacklist
  // But we can tell the client to remove it
  res.json({ message: "Logout successful. Please remove the token on client side." });
});

module.exports = router;