const mongoose = require("mongoose");
const dbConnect=async()=>{
    await mongoose.connect("mongodb+srv://NamasteNode:Namaste@namastenode.cgmaspt.mongodb.net/?appName=NamasteNode");
};
  
module.exports=dbConnect;
