import axios from "axios";
import {  useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { addConnections } from "../utils/connectionSlice";
const Connections=()=>
{
    const dispatch = useDispatch();
    const connections=useSelector((store)=>store.connection);
    const fetchConnections=async()=>
    {
        try
        {
        const res=await axios.get(BASE_URL+"/user/connections", { withCredentials: true });
        console.log(res.data.data);
        dispatch(addConnections(res.data.data));
        }
        catch(err)
        {
            console.error("Error fetching connections:", err);
        }
    }
    useEffect(()=>
    {fetchConnections();},[]);
    if(!connections)
    {   console.log("hello 1");
        return <h1>hello</h1> ;
    }
    if(connections.length===0)
        {  console.log("hello 2");
            return <h1>No Connections found</h1>;
        } 


    return (<div className=" text-center my-10 w-1/2 mx-auto">
        <h1 className="text-bold  text-white text-3xl">Connections</h1>
       {connections.map(connection=>{
        const {_id,firstName,lastName,photoUrl,age,gender,about}=connection;
        return (
            <div key={_id} className="flex m-4 p-4  rounded-lg bg-base-300">
                <div >
                   <img alt="photo" className="w-20 h-20 rounded-2xl" src={photoUrl}/>
                </div>
                <div className="text-left mx-4">
                   <h2 className="font-bold text-xl">{firstName+" "+lastName}</h2>
                   {age&&gender&&<p>{age+","+gender}</p>}
                   <p>{about}</p>
                   </div>
            </div>
        )
       })} 
    </div>);
}
export default Connections;