const express=require('express');
const profileRouter=express.Router();
const {userAuth}=require('../middlewares/auth.js');
const {validateProfileEditData}=require('../utils/validation.js');
profileRouter.get("/profile/view",userAuth,async (req,res)=>
{
    try
    {
       const user=req.user;
       res.send(user);
    }
    catch(err)
    {
       res.status(400).send("Error: "+err.message);
    }
    res.send("Reading cookies");
});
profileRouter.patch("/profile/edit",userAuth,async (req,res)=>
{  
    try
    {
       if(!validateProfileEditData(req))
       {
        throw new Error("One of the field is not allowed to edit");
       };
       const loggedinUser=req.user;
       Object.keys(req.body).forEach((key)=>(loggedinUser[key]=req.body[key]));
      await loggedinUser.save();
      res.status(200).json({
  message: "Profile updated successfully",
  data: loggedinUser
});
       

    }
    catch(err)
    {
        res.status(400).send("Error: "+err.message);
    }
})
module.exports=profileRouter;