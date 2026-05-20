const jwt=require('jsonwebtoken');
const user=require("../models/user.js");
const User = require('../models/user.js');
const userAuth=async (req,res,next)=>
{
try
{
const cookies=req.cookies;
const {token}=cookies;
console.log(token);
if(!token)
{   console.log("Error");
   return res.status(401).send("You are not logged in, please log in !! ");
}
const decodedObj=await jwt.verify(token,"Dev@Tinder");
const {_id}=decodedObj;
const user=await User.findById(_id);
if(!user)
{
    throw new Error("User not found");
}
req.user=user;
next();
}
catch(err)
{
    res.status(400).send("Error: "+err.message);
}
}
module.exports={userAuth};