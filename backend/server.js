require("dotenv").config();


const express=require("express");
const cors=require("cors");

const db=require("./config/db");


require("./models/User");
require("./models/Task");


const app=express();


app.use(cors());
app.use(express.json());


app.use("/api/auth",
require("./routes/authRoutes"));


app.use("/api/tasks",
require("./routes/taskRoutes"));



db.sync().then(()=>{

app.listen(5000,()=>{

console.log("Server running");

});

});