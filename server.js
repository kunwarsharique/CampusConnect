require("dotenv").config();
const express=require("express");
const app=express();
app.use(express.json());
app.use((req, res, next) => {
    console.log("New request received!");
    next();
});
app.get("/",(req,res)=>{
    res.send("Welcome to the campusConnect!");
})
app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});
app.post("/register",(req,res)=>{
    const student=req.body;
    console.log(student);
    res.status(201).send("Student registered successfully!");
})

app.listen(3000,()=>{
    console.log("server is running on the port 3000");
})