const express=require("express");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
require("dotenv").config();

const app=express();
const PORT=3000;
const users=[];

app.get("/",(req,res)=>{
    res.send("Server is running");
});

app.get("/register",async(req,res)=>{
    const {email,password}=req.query;
    if(!email||!password){
        return res.send("Email and password are required");
    }
    const exist=users.find(user=>user.email==email);
    if(exist){
        return res.send("User already exists");
    }
    const hashedPassword=await bcrypt.hash(password,10);
    users.push({
        email,
        password:hashedPassword,
    });
    res.send("User registered successfully");
});

app.get("/login",async(req,res)=>{
    const {email,password}=req.query;
    if(!email||!password){
        return res.send("Email and password are required");
    }
    const user=users.find(user=>user.email===email);
    if(!user){
        return res.send("Invalid email or password");
    }
    const isMatch=await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.send("Invalid email or password");
    }
    const token=jwt.sign(
        {email:user.email},
        process.env.JWT_SECRET,
        {expiresIn:"10m"},
    );
    res.end(token);
});

app.get("/invoke", (req, res) => {
    const {token}=req.query;
    try{
        jwt.verify(token,process.env.JWT_SECRET);
        res.send("Function invoked successfully");
    } 
    catch (err) {
        res.send("Access denied");
    }
});

app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
});