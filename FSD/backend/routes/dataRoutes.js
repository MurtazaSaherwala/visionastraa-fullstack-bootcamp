const protect = require("../middleware/authMiddleware.js");
const express = require("express");

const router = express.Router();

router.get("/profile", protect, async (req, res) => {
    res.json({
        message : "Protected Route",
        user : req.user
    });
});

router.get("/fleet", protect, (req, res) => {
    res.json({
        message : "Fleet data accessed",
        user : req.user,
        vehicles : ["Car 1", "Car 2", "Car 3", "Car 4", "Car 5"]
    });
});

module.exports = router;