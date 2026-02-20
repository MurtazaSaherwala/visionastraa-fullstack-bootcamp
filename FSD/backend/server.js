require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const authRoutes = require("./routes/authRoutes");
const dataRoutes = require("./routes/dataRoutes")

const app = express();
app.use(express.json())

// const crypto = require("crypto");
// const hash = crypto.createHash("sha256")
// .update("hello124")
// .digest("hex");
// console.log(hash);
// 27cc6994fc1c01ce6659c6bddca9b69c4c6a9418065e612c69d110b3f7b11f8a
// 0adab7ae55361051e894624d2e8f35438e7193f160c8de94e72190142cb02d12

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");

    app.listen(3000, () => {
      console.log("Server running on port 3000");
    });
  })
  .catch((err) => {
    console.error("DB connection failed:", err.message);
  });

app.use("/api/auth", authRoutes);
app.use("/api/data" , dataRoutes);

app.get("/", (req, res) => {
  res.json({ message : "Server is running" })
})
