const express = require("express");

const router = express.Router();

const User = require("../models/User");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

router.post("/register",async(req,res)=>{

try{

const {email,password} = req.body;

const hashedPassword = await bcrypt.hash(password,10);

const user = new User({

email,

password:hashedPassword

});

await user.save();

res.json({message:"User Registered"});

}catch(err){

res.status(500).json({message:err.message});

}

});

router.post("/login",async(req,res)=>{

try{

const {email,password} = req.body;

const user = await User.findOne({email});

if(!user){

return res.status(400).json({message:"User not found"});

}

const validPassword = await bcrypt.compare(password,user.password);

if(!validPassword){

return res.status(400).json({message:"Invalid password"});

}

const token = jwt.sign({id:user._id},"secretkey",{expiresIn:"1h"});

res.json({token});

}catch(err){

res.status(500).json({message:err.message});

}

});

module.exports = router;