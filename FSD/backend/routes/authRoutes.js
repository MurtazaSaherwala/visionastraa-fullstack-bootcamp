const express = require("express");
const User = require("../models/User.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const router = express.Router();

router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const userExsists = await User.findOne({ email });

        if(userExsists){
            return res.status(400).json({ message : "Email already registered" })
        }

        const salt = await bcrypt.genSalt(10);

        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            name,
            email,
            password : hashedPassword
        });

        res.status(201).json({
            _id : user._id,
            name : user.name,
            email : user.email,
            role : user.role
        });
    } catch (error) {
        res.status(500).json({ message : error.message })
    }
});

router.post("/login", async (req, res) => {
    try{
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message : "Email and password required" })
        }

        const user = await User.findOne({ email });

        if(!email){
            return res.status(400).json({ message : "Invalid Credentials" });
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if(!isMatch){
            return res.status(400).json({ message : "Invalid Credentials" });
        }

        const token = jwt.sign({
            id : user._id,
            role : user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn : "1h"
        });

        res.status(200).json({
            _id : user._id,
            name : user.name,
            email : user.email,
            role : user.role,
            token
        });
    } catch (error) {
        res.status(500).json({ message : error.message })
    }
})

router.get("/", (req, res) => {
  res.json({ message : "Server is running at /" })
})


module.exports = router;