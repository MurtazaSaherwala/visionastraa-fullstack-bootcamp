require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const Vehicle = require("./models/Vehicle.js")

const app = express();
app.use(express.json())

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

app.get("/api/vehicles", async (req, res) => {
  try {
    const vehicles = await Vehicle.find();
    //const vehicles = await Vehicle.findOne({VIN : "12345"});
    //const vehicles = await Vehicle.findById(id);
    //const vehicles = await Vehicle.find({batter_percentage : {$lt : 20}});
    res.status(200).json(vehicles);
  } catch (error) {
    console.error(error);
    res.status(500).json({message : error.message});
  }
});

app.get("/api/vehicles/:id", async (req, res) => {
  try {
    const vehicles = await Vehicle.findById(req.params.id);
    res.status(200).json(vehicles);
  } catch (error) {
    console.error(error);
    res.status(500).json({message : error.message});
  }
});

app.post("/api/vehicles", async (req, res) => {
  try{
    const { battery_percentage } = req.body;

    const vehicle = new Vehicle ({
      ...req.body,
      battery_history : [
        {percentage : battery_percentage}
      ]
    });
    await vehicle.save();

    res.status(201).json(vehicle);
  } catch (error) {
    if (error.code === 11000){
      res.status(400).json({message : "Vehicle VIN already exists"})
    }
    console.error(error);
    res.status(400).json({message : error.message})
  }
});


app.put("/api/vehicles/:id", async (req, res) => {
  try {
    const updatedVehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new : true , runValidators : true}
    );

    if (!updatedVehicle) {
      return res.status(404).json({message : "Vehicle not found"});
    }

    res.status(201).json(updatedVehicle);
  } catch (error) {
      res.status(400).json({message : error.message});
  }
});

app.delete("/api/vehicles/:id", async (req, res) => {
  try {
    const deletedVehicle = await Vehicle.findByIdAndDelete(req.params.id);

    if(!deletedVehicle){
      return res.status(404).json({message : "Vehicle not found"});
    }

    res.json({message : "Vehicle deleted successfully",
      deletedVehicle : deletedVehicle})
  } catch (error) {
    res.status(500).json({message : error.message});
  }
});
