const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();

app.use(cors({
  origin: "http://localhost:3000"
}));

app.use(express.json());

const SECRET_KEY = "secretkey";

app.post("/register", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password required"
    });
  }


  res.json({
    message: "User registered successfully"
  });
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;


  if (email === "admin@test.com" && password === "1234") {

    const token = jwt.sign(
      { email: email, role: "admin" },
      SECRET_KEY,
      { expiresIn: "1h" }
    );

    return res.json({
      message: "Login successful",
      token
    });
  }

  res.status(401).json({
    message: "Invalid credentials"
  });
});


function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "No token provided"
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
}


app.get("/dashboard", verifyToken, (req, res) => {
  res.json({
    message: "Welcome to dashboard",
    user: req.user
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});