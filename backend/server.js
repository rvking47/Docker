import express from "express";
import dotenv from "dotenv";
import ConnectDB from "./db/mongoDB.js";
import cors from "cors";

const app=express();
dotenv.config();
ConnectDB();

app.use(cors());

const PORT=process.env.PORT || 5001;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend server is running with Docker1");
  console.log("Backend server is running with Docker");
});

app.listen(PORT,()=>console.log(`Server running on port ${PORT}`));