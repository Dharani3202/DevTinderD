import { useDispatch } from "react-redux";
import { BASE_URL, PHOTO_URL } from "../utils/constants";
import {removeUserFromFeed} from "../utils/feedSlice";
import axios from "axios";
const UserCard=({ user })=>
{
    const dispatch=useDispatch();
    console.log(user);
    const handleSendRequest=async (status,userId)=>
    {
        try
        {
            const res=await axios.post(BASE_URL+"/request/send/"+status+"/"+userId,{},{withCredentials:true});
            dispatch(removeUserFromFeed(userId));
        }
        catch(err)
        {
            console.log(err.response?.data || err.message);
            if (err.response?.data?.message === "connection request already sent") {
      dispatch(removeUserFromFeed(userId));
        }
    }
}


    return (<div className="card w-96 bg-base-300 shadow-xl h-full p-3">
    <div className="">
  <figure>
    <img
      src={PHOTO_URL}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{user.firstName+" "+user.lastName}</h2>
    <p>
  {user.age ? user.age : "N/A"} {user.gender ? user.gender : ""}
    </p>
    <p>{user.about ? user.about : "No bio available."}</p>
  <div className="card-actions justify-end">
      <button className="btn btn-primary" onClick={()=>handleSendRequest("ignored",user._id)}>Ignore</button>
     <button className="btn btn-secondary" onClick={()=>handleSendRequest("interested",user._id)}>Interested</button>

    </div>
  </div>
</div>
</div>);
}
export default UserCard;