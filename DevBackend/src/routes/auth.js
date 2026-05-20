const express=require('express');
const authRouter=express.Router();
const {validateSignUpData}=require('../utils/validation.js');
const User=require("../models/user.js");
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
authRouter.post("/login", async (req,res)=>
{
try
{
  const {emailId,password}=req.body;
  const user=await User.findOne({emailId:emailId});
  if(!user)
  {
    throw new Error("User not found");
  }
  const isPasswordValid=await bcrypt.compare(password,user.password);
  if(isPasswordValid)
  {
    const token=await user.getJWT();
    console.log(token);
    res.cookie("token",token);
    res.send(user);
  }
  else
  {
    throw new Error("Incorrect password");
  }
}
catch(err)
{
    res.status(400).send("Error: "+err.message);
}
});
authRouter.post("/signup",async (req,res)=>{
    console.log(req.body);
    
        try{
             validateSignUpData(req);
             const {password,firstName,lastName,emailId,age,gender,about,skills,photoUrl}=req.body;
             const passwordHash=await bcrypt.hash(password,10);
             const user=new User({password:passwordHash,firstName,lastName,emailId,age,gender,about,skills,photoUrl});
            const savedUser=await user.save();
            const token=await savedUser.getJWT();
    console.log(token);
    res.cookie("token",token);
        res.json({message:"User added successfully",data:savedUser});
        }
        catch(err)
        {
            res.status(400).send("Error saving data into db");
            console.log(err);
        }
});
authRouter.post("/logout",async (req,res)=>
{
res.cookie("token",null,{expires: new Date(Date.now()),});
res.send("Logout succesfull");
});
module.exports=authRouter;