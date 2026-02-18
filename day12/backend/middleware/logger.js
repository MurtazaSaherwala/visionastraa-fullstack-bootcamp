import fs from "fs";

export function logger(req, res, next) {
    const start = Date.now();
    
    res.on("finish", () => {
        const duration = Date.now() - start;
        const host = req.host;
        const timestamp = new Date().toISOString();
        const logMessage = `[${timestamp}] ${req.method} ${req.url} | ${res.statusCode} | ${duration}ms | Host : ${host}`;
        
        fs.appendFile("server.log", logMessage + "\n", (err) => {
            if(err){
                console.log("Failed to write");
            }
        });
    });
    next();
}

