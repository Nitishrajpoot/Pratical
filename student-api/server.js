const express = require("express");
const mongoose = require("mongoose");

const studentRoutes = require("./routes/studentRoutes");

const app = express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/studentdb")
.then(()=>console.log("DB connected"))
.catch(err=>console.log(err));

app.use("/students", studentRoutes);

app.listen(5000, ()=>{
    console.log("Server running");
});