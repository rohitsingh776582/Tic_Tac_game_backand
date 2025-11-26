const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const app = express();
app.use(express.json());

// cors setup
app.use(
  cors({
    origin: "https://tic-tack-toe-game-frontend.onrender.com",
    methods: "GET,POST,PUT,DELETE",
    credentials: true,
  })
);

// DB connect
connectDB();

// Routes
app.use("/api/auth", authRoutes);

app.listen(process.env.PORT, () => {
  console.log("Server running on " + process.env.PORT);
});



