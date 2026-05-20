import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";
const Login=()=>
{
    const [emailId,setEmailId]=useState("abhi@gmail.com");
    const [password,setPassword]=useState("Ammu@2004");
    const [error,setError]=useState("");
    const [firstName,setFirstName]=useState("");
    const [lastName,setLastName]=useState("");
    const [isLoginForm,setIsLoginForm]=useState(true);
    const dispatch=useDispatch();
    const navigate=useNavigate();

    const handleLogin=async ()=>
    {

      try
      {

        const res=await axios.post(BASE_URL+"/login",{emailId,password}, { withCredentials: true });
        dispatch(addUser(res.data));
        return navigate("/feed");
      }
      catch(err)
      {
        setError(err?.response?.data || "An error occurred during login. Please try again.");
        console.error(err);
      }
     
    };
    const handleSignUp=async()=>
    {
      try{
         const res=await axios.post(BASE_URL+"/signup",{firstName,lastName,emailId,password},{withCredentials:true})
     dispatch(addUser(res.data.data));
     return navigate("/profile");
        }
      catch(err)
      {
         console.log(err.response.data);
      }
    };
    return (<div>
        <div className="card-body items-center text-center flex justify-center">
    <h2 className="card-title">{isLoginForm?"Login":"SignUp"}</h2>
     <fieldset className="fieldset">
      {!isLoginForm&&(
        <>
        <legend className="fieldset-legend">First Name</legend>
  <input type="text" className="input" value={firstName}
  onChange={(e)=>setFirstName(e.target.value)}/>
   <legend className="fieldset-legend">Last Name</legend>
  <input type="text" className="input" value={lastName}
    onChange={(e)=>setLastName(e.target.value)}/>

        </>
      )}
       
  <legend className="fieldset-legend">Email</legend>
  <input type="text" className="input" value={emailId}
  onChange={(e)=>setEmailId(e.target.value)}/>
  <legend className="fieldset-legend justify-center">Password</legend>
  <input type="password" className="input" value={password}
  onChange={(e)=>setPassword(e.target.value)}/>
</fieldset>
<p className="bg-red-500">{error}</p>
    <div className="card-actions">
      <button className="btn btn-primary my-5" onClick={isLoginForm?handleLogin:handleSignUp}>{isLoginForm?"Login":"SignUp"}</button>
      <p className="m-auto cursor-pointer py-2" onClick={()=>setIsLoginForm((value)=>!value)}>{isLoginForm?"New User? Signup here": "Existing user? Login here  " }</p>

    </div>
  </div>

</div>
    );
}
export default Login;