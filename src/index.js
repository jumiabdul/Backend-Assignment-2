import express from "express";
import dbConnect from "./config/db.js";
import postRoutes from "./routes/postRoutes.js";

const app = express();
app.use(express.json());

//Connect to DB
dbConnect();

//Routes
app.use("/",postRoutes);

const PORT=5000;
app.listen(PORT,()=>{
    console.log(`App is running on port ${PORT}`)
})