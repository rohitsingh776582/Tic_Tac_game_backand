const express = require("express");
const router = express.Router();
const { registerUser, LoginUser } = require("../controllers/auth.controller");
const auth = require("../middleware/authMiddleware");

router.post("/register",registerUser);
router.post("/login",  LoginUser);

module.exports = router;
