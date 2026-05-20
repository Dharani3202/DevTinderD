import {  useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";
const EditProfile=({user})=>
{   
const [firstName, setFirstName] = useState(user?.firstName || "");
const [lastName, setLastName] = useState(user?.lastName || "");
const [photoUrl, setPhotoUrl] = useState(user?.photoUrl || "");
const [age, setAge] = useState(user?.age || "");
const [gender, setGender] = useState(user?.gender || "");
const [about, setAbout] = useState(user?.about || "");
const [error, setError] = useState("");
const [showToast, setShowToast] = useState(false);
    const dispatch=useDispatch();
    const SaveProfile=async()=>
    {
        setError("");
      try{
             const res=await axios.patch(BASE_URL+"/profile/edit",{firstName,lastName,photoUrl,age,gender,about}, { withCredentials: true });
            console.log(res.data);
             dispatch(addUser(res.data.data));
        console.log("saved");
        setShowToast(true);
        setTimeout(()=>
        {
            setShowToast(false);
        },3000);
      }
      catch(err)
      {
        console.log("error");
        setError(err.response.data);
      }
    }
   

    
   
    return (
  <>
    <div>
      <div className="card w-96 bg-base-300 shadow-xl h-full px-10 py-2">
        <h2 className="card-title">Edit Profile</h2>

        <fieldset className="fieldset">
          <legend className="fieldset-legend">First Name</legend>
          <input type="text" className="input" value={firstName}
           onChange={(e) => {
  setFirstName(e.target.value);

  dispatch(addUser({
    ...user,
    firstName: e.target.value
  }));
}}/>

          <legend className="fieldset-legend">Last Name</legend>
          <input type="text" className="input" value={lastName}
            onChange={(e)=>setLastName(e.target.value)} />

          <legend className="fieldset-legend">Photo URL</legend>
          <input type="text" className="input" value={photoUrl}
            onChange={(e)=>setPhotoUrl(e.target.value)} />

          <legend className="fieldset-legend">Age</legend>
          <input type="text" className="input" value={age}
            onChange={(e)=>setAge(e.target.value)} />

          <legend className="fieldset-legend">Gender</legend>
          <input type="text" className="input" value={gender}
            onChange={(e)=>setGender(e.target.value)} />

          <legend className="fieldset-legend">About</legend>
          <input type="text" className="input" value={about}
            onChange={(e)=>setAbout(e.target.value)} />
        </fieldset>

        <div className="card-actions">
          <p className="my-4 text-red-500">{error}</p>
          <button className="btn btn-primary my-5" onClick={SaveProfile}>
            Save Profile
          </button>
        </div>
      </div>
    </div>

    {showToast && (
      <div className="toast toast-top toast-end">
        <div className="alert alert-success">
          <span>Profile saved successfully!</span>
        </div>
      </div>
    )}
  </>
);
}
export default EditProfile;