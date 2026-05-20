const mongoose=require('mongoose');
const User=require('./user.js');
const connectionRequestSchema=new mongoose.Schema({
    fromUserId:
    {
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'User'
    },
    toUserId:
    {
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'User'
    },
    status:
    {
        type:String,
        required:true,
        enum:
        {
            values:["ignored","interested","accepted","rejected"],
            message:'{VALUE} is incorrect status type'
        }
    }
},
{
    timestamps:true
});
const connectionRequest=new mongoose.model("connectionRequest",connectionRequestSchema);
module.exports=connectionRequest;
connectionRequestSchema.pre("save",async function(next)
{
const connectionRequest=this;
console.log("HI   " +connectionRequest.fromUserId.toString());
if(connectionRequest.fromUserId.toString().equals(connectionRequest.toUserId.toString()))
{
    throw new Error("you cannot send connection request to yourself");
}
next();
})