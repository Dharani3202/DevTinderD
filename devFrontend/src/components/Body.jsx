import { useNavigate, Outlet } from "react-router-dom";
import NavBar from "./NavBar";
import Footer from "./Footer";
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../utils/constants";
import axios from "axios";
import { addUser } from "../utils/userSlice";
import {   useEffect } from "react";

const Body=()=>
{
    const dispatch=useDispatch();
    const Navigate=useNavigate();
    const userData=useSelector((store)=>store.user);
    const fetchUser=async()=>
    {
        if(userData)
        {
            return;
        }
        try{
            const res =await axios.get(BASE_URL+"/profile/view", { withCredentials: true });
            dispatch(addUser(res.data));
        }
        catch(err){
            
            if(err.status==401)
            {
                            Navigate('/login');

            }
            console.error("Error fetching user profile:", err);
        }
    }
    useEffect(()=>
    {
        fetchUser();
    },[]);
    return  ( <>
   <NavBar/>
   <Outlet/>
   <Footer/>
        </>
    );
}
export default Body;