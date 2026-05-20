const express=require('express');
const userRouter=express.Router();
const User=require('../models/user.js');
const {userAuth}=require('../middlewares/auth.js');
const connectionRequest=require('../models/connectionRequest.js');
const { Connection } = require('mongoose');

userRouter.get("/user/requests/recieved",userAuth,async(req,res)=>
{
    try
    {
        const user=req.user;
        const connectionRequestData=await connectionRequest.find({toUserId:user._id.toString(),status:"interested"}).populate("fromUserId",["firstName","lastName"]);
        res.json({message:"data fetched successfully",data:connectionRequestData});
    }
    catch(err)
    {   console.log(err);
        res.status(400).json({message:"Error: "+err.message});
    }
});
userRouter.get("/user/connections",userAuth,async(req,res)=>{
    try
    {
const user=req.user;
const connectionRequestData=await connectionRequest.find(
    {$or:[{fromUserId:user._id.toString(),status:"accepted"},
        {toUserId:user._id.toString(),status:"accepted"}]}).populate("fromUserId toUserId",["firstName","lastName"]);
const data=connectionRequestData.map((connection)=>{
    if(connection.fromUserId._id.toString()===user._id.toString())
    {
        return connection.toUserId;
    }
    return connection.fromUserId;
}
);

    
res.send({message:"data fetched successfully",data:data});
    }
    catch(err)
    {
res.status(400).json({message:"Error: "+err.message});  
    }
});
userRouter.get("/feed",userAuth,async(req,res)=>
{
    try
    {   const page=parseInt(req.query.page)||1;
        const limit=parseInt(req.query.limit)||10;
        const user=req.user;
        const connectionRequestData=await connectionRequest.find({
            $or:[{fromUserId:user._id.toString()},{toUserId:user._id.toString()}]
        }).select("fromUserId toUserId");
        const hideUsersFromFeed=new Set();
        connectionRequestData.forEach((connection)=>{
            hideUsersFromFeed.add(connection.fromUserId.toString());
            hideUsersFromFeed.add(connection.toUserId.toString());
        });
        const users=await User.find({$and:[{_id:{$nin:Array.from(hideUsersFromFeed)}},{_id:{$ne:user._id.toString()}}]}).select("firstName lastName").skip((page-1)*limit).limit(limit);
        res.send({message:"data fetched successfully",data:users});
    }
    catch(err)
    {
        res.status(400).json({message:"Error: "+err.message});
    }
})
module.exports=userRouter;