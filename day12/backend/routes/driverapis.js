import express from "express";
import fs from "fs";


const router = express.Router()


function apiKeyCheck (req, res, next) {
    const apiKey = req.headers["x-api-key"];

    if (apiKey !== "12345"){
        return res.status(403).json({message : "Invalid API Key"});
    }

    next()
}

router.use(apiKeyCheck);

let drivers = [
    {
        id : 1,
        name : "Rahul Sharma",
        licenseNumber : "DL12345",
        experienceYears : 5
    },
    {
        id : 2,
        name : "Ankit Verma",
        licenseNumber : "MH67890",
        experienceYears : 3
    }
];

// app.use((req, res, next) => {
//     console.log("Incoming Request", req.method, req.url);
//     next();
// })

// function checkAdmin(req, res, next) {
//     const isAdmin = true;

//     if(!isAdmin){
//         return res.status(403).json({message : "Access Denied"});
//     }

//     next();
// }

// app.use((req, res, next) => {
//     req.requestTime = new Date().toISOString();
//     next();
// })


router.get("/api/drivers", (req, res) => {
    res.status(200).json(drivers);
})

router.get("/api/drivers/:id", (req, res) => {
    const id = parseInt(req.params.id);

    if(isNaN(id)){
        return res.status(400).json({message : "Invalid Driver ID"})
    }

    const driver = drivers.find(d => d.id === id);

    if(!driver) {
        return res.status(404).json({message : "Driver not found"});
    }

    res.status(200).json(driver);
})

router.post("/api/drivers", (req, res) => {
    const { name, licenseNumber, experienceYears } = req.body;

    if(!name ||  !licenseNumber || experienceYears === undefined){
        return res.status(400).json({
            message : "All fields Are Required"               
        });
    }

    if (typeof name !== "string" || typeof licenseNumber !== "string"|| typeof experienceYears !== "number") {
        return res.status(400).json({message : "Invalid data types"});
    }

    const duplicate = drivers.some(
        d => d.licenseNumber === licenseNumber
    );

    if(duplicate) {
        return res.status(400).json({message : "License already exists"});
    }

    const newDriver = {
        id : drivers.length + 1,
        name,
        licenseNumber,
        experienceYears
    };
    drivers.push(newDriver)

    res.status(201).json(newDriver);
});

router.put("/api/drivers/:id" , (req, res) => {

    const id = parseInt(req.params.id);

    if(isNaN(id)){
        return res.status(400).json({message : "Invalid Driver ID"})
    }

    const driver = drivers.find(d => d.id === id);

    if(!driver) {
        return res.status(404).json({message : "Driver not found"});
    }

    const { name, licenseNumber, experienceYears } = req.body;

    if(!name ||  !licenseNumber || experienceYears === undefined){
        return res.status(400).json({
            message : "All fields Are Required"               
        });
    }

    if (typeof name !== "string" || typeof licenseNumber !== "string"|| typeof experienceYears !== "number") {
        return res.status(400).json({message : "Invalid data types"});
    }

    const newDriver = {
        id,
        name,
        licenseNumber,
        experienceYears
    };
    drivers.push(newDriver)

    res.status(200).json(newDriver);
});

router.delete("/api/drivers/:id", (req, res) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({message : "Invalid Driver ID"});
    }

    const driverExists = drivers.some(d => d.id === id);
    if(!driverExists) {
        return res.status(400).json({message : "Driver not found"});
    }
    const deletedDriver = drivers.find(d => d.id === id);
    
    drivers = drivers.filter(d => d.id !== id);

    res.status(200).json({deletedData : deletedDriver, message: "Driver deleted successfully"})
})

router.get("/api/time", (req, res) => {
    res.json({
        time : req.requestTime
    });    
});

export default router;