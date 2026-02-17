import express from "express";
// import fs, { readFileSync } from "fs";
// import { add, subtract} from "./math.js"
// import { Server } from "http";
// import { uptime } from "process";


const app = express();
const PORT = 3000;

const vehicles = [
    {id: 1, type: "Car", Status : "Active"},
    {id: 2, type: "Truck", Status : "Maintainance"},
    {id: 3, type: "Bike", Status : "Inactive"}
];

app.get("/status", (req, res) => {
    res.json({
        server : "Running",
        uptime : process.uptime(), 
        time : new Date().toISOString()
    });
});

app.get("/api/vehicles" , (req, res) => {
    const status = req.query.status

    const vehicles = [
        {id: 1, type: "Car", Status : "active"},
        {id: 2, type: "Truck", Status : "maintainance"},
        {id: 3, type: "Bike", Status : "inactive"}
    ]
    if (status){
        const filterdVehicle = vehicles.filter((vehicle) => vehicle.Status === status)
        return res.json({
        success : true,
        count: filterdVehicle.length,
        data : filterdVehicle
    }); 
    }

    return res.json({
        success : true,
        count: vehicles.length,
        data : vehicles
    });
});


app.get("/api/vehicles/:id" , (req, res) => {
    const vehicleId = parseInt(req.params.id);

    const vehicle = vehicles.find(v => v.id === vehicleId);

    if(!vehicle) {
        return res.status(404).json({message : "Vehicle Not Found"})
    }

    res.json(vehicle)
})

app.get("/error", (req, res) => {
    res.status(500).send("Internal server error")    
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})



// app.get("/", (req, res) => {
//     console.log(req)
//     console.log(req.method)
//     res.send("Home Page");
// });

// app.get("/about", (req, res) => {
//     res.send("About Page");
// });

// app.get("/users", (req, res) => {
//     res.json([
//         {id: 1, name : "Murtaza"},
//         {id: 2, name : "Rheagel" }
//     ]);
// });



// app.get("/search", (req, res) => {
//     console.log(req.query.name)
//     res.send("Search Endpoint")
// });




// app.listen(PORT, () => {
//     console.log("server is runnig on port 3000")
//     console.log(add(20, 200090));
//     console.log(subtract(20, 200090));

//     console.log(__dirname);
//     console.log(__filename);
//     console.log(process.version);
// })

// const logMessage = `Vehicle entered at ${new Date().toISOString()}\n`;

// fs.appendFileSync("logs.txt",logMessage)


// const content = fs.readFileSync("logs.txt", "utf-8")
// console.log(content);