import express from "express";
import studentsRoutes from "./src/routes/studentsRoutes.js";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { ensureDatabase, testConnection } from "./src/config/db.js";
import { initDb } from "./src/config/initDb.js";
import cookieParser from "cookie-parser";
import authRoutes from "./src/routes/authRoutes.js"


const app = express();
const PORT = 8000;

app.use(express.json());
app.use(cookieParser());
app.use(logger);

app.use((req,res,next)=>{
    console.log(`${req.method}${req.url}`);
    next();
});



app.get("/", (req, res) => {
    res.send("Backend says hello to you!");
});

app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        message: "The server is healthy",
    });
});

app.get("/api/about", (req, res) => {
    res.json({
        project: "class",
        version: "v1.2.1",
    });
});

app.use("/api/students", studentsRoutes);
app.use("/api/auth",authRoutes)
app.use(notFound);
app.use(errorHandler);`11`

// app.listen(PORT, () => {
//     console.log(`server is running on ${PORT}`);
// });

async function start() {
    try{
        await initDb();
        app.listen(PORT,()=>{
            console.log(`Server started at ${PORT}`)
        });
    } catch(error){
        console.error("Could not start the server:",error.message);
        process.exit();
    }
}
start()