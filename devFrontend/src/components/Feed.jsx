import { useDispatch } from "react-redux";
import { addFeed } from "../utils/feedSlice";
import { BASE_URL } from "../utils/constants";
import axios from "axios";
import { useSelector } from "react-redux";
import {  useEffect } from "react";
import UserCard from "./UserCard";
const Feed=()=>
{  
    const feed=useSelector((store)=>store.feed);
   const dispatch=useDispatch();
    const getFeed=async()=>
    {
        if(feed.length>0)
        {
            return;
        }
        try
        {
            const res=await axios.get(BASE_URL+"/feed", { withCredentials: true });
        dispatch(addFeed(res.data.data));
        }
        catch(err)
        {
            console.error("Error fetching feed data:", err);
        }
        
    }
    useEffect(()=>
    {
        getFeed();
    },[]);

    if(!feed) return;
    if(feed.length<=0) return <h1>No new users found</h1>
    return feed && (
    <div className="flex justify-center items-center min-h-screen ">
    
    <UserCard  user={feed[0]} />
    </div>);

}
export default Feed;