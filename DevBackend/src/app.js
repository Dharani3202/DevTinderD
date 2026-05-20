const express=require('express');
const app=express();
const authRouter=require('./routes/auth.js');
const profileRouter=require('./routes/profile.js');
const requestRouter=require('./routes/request.js');
const dbConnect=require("./config/database.js");
const userRouter=require('./routes/user.js');
const cors=require('cors');
const cookieParser=require('cookie-parser');
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:5173", // your frontend
  credentials: true
}));

app.use("/",authRouter);
app.use("/",profileRouter);
app.use("/",requestRouter);
app.use("/",userRouter);



dbConnect().
then(()=>{console.log("Database connected successfully");
    app.listen(3000,()=>
{
    console.log("Server is up ");
});
})
.catch((err)=>
{
    console.log("there was an error in the database");
    console.log(err);
})
;

