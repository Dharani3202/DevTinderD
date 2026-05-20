const express=require('express');
const requestRouter=express.Router();
const {userAuth}=require('../middlewares/auth.js');
const connectionRequest=require('../models/connectionRequest.js');
const User = require('../models/user.js');
requestRouter.post("/request/send/:status/:toUserId",userAuth,async (req,res)=>
{
    try
    {  const allowedStatus=["ignored","interested"];
       
        const fromUserId=req.user._id;
        const toUserId=req.params.toUserId;
        const status=req.params.status;

        if(!allowedStatus.includes(status))
        {
           return res.status(400).json({message:"invalid status type"});
        }
       const toUser=await User.findById(toUserId);
       if(!toUser)
       {
        return res.status(404).json({message:"the user whom you sent the request is not found"})
       }
       if(fromUserId.toString() === toUserId.toString()) {
    return res.status(400).json({ message: "You cannot send request to yourself" });
}
        const existingConnectionRequest=await connectionRequest.findOne({
            $or:[{fromUserId:fromUserId,toUserId:toUserId},{fromUserId:toUserId,toUserId:fromUserId}]
        });
        if(existingConnectionRequest)
        {
            return res.status(400).json({message:"connection request already sent"});
        }
        const request=new connectionRequest({fromUserId:fromUserId,toUserId:toUserId,status:status});
        const data=await request.save();
        res.json({message:fromUserId +" " +status + " "+toUserId,data:data});
    }
    catch(err)
    {
       res.status(400).send("ERROR: "+err.message);
    }
});
requestRouter.post("/request/review/:status/:requestId",userAuth,async(req,res)=>
{
    try
    {
          const user=req.user;
          console.log(user);
          const allowedStatus=["accepted","rejected"];
          const status=req.params.status;
          const requestId=req.params.requestId;
          if(!allowedStatus.includes(status))
          {
             return res.status(400).json({message:"Status not allowed"});
          }
          const connectionRequestData=await connectionRequest.findOne({_id:requestId,
            toUserId: user._id.toString(), 
            status: "interested"
          });
          console.log(connectionRequestData);
          console.log("connection request data");
          if(!connectionRequestData)
          {
            return res.status(404).json({message:"Connection request not found"});
          }
          connectionRequestData.status=status;
          await connectionRequestData.save();
          res.json({message:"Connection request "+status,request:connectionRequestData});
    }
    catch(err){
             res.status(400).json({message:"Error: "+err.message});
    }
})
module.exports=requestRouter;