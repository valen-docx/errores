import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { test } from "./backend/controllers/prediccion.controllers.js";

dotenv.config();
mongoose.connect(process.env.url_bd)
   .then(() => console.log("Todo jala"))
   .catch((error) => ("No esta jalando"));

const app = express();
app.use(cors());


app.listen(4000,() => 
    console.log("Esta funcionando el servidor"));

test();
