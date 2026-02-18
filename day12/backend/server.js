import express from "express";
import { logger } from "./middleware/logger.js"
import router from "./routes/driverapis.js"
 

const app = express();
const PORT = 3000;

app.use(express.json())
app.use(logger);
app.use("/api/drivers", router)

app.listen(3000, () => {
    console.log("Server running on port 3000");
});