import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../utils/constants";
import axios from "axios";
import { addRequests,removeRequest } from "../utils/requestSlice";
import { useEffect } from "react";
const Requests=()=>
{   const requests=useSelector(store=>store.requests);
    const dispatch=useDispatch();
    const reviewRequest=async(status,_id)=>
    {
        try
        {
           const res=axios.post(BASE_URL+"/request/review/"+status+"/"+_id,{},{withCredentials:true});
           dispatch(removeRequest(_id));
           console.log(res.data);
        }
        catch(err)
        {
           console.log(err.message);
        }
    }
    const fetchRequests=async()=>
    {
        try{
           const res=await axios.get(BASE_URL+"/user/requests/recieved",{withCredentials:true});
           dispatch(addRequests(res.data.data));
        }
        catch(err)
        {
            console.log(err.message);
        }
    }
    useEffect(()=>
    {
        fetchRequests();
    },[]);
    if(!requests)
    {   console.log("hello 1");
        return <h1>hello</h1> ;
    }
    if(requests.length===0)
        {  console.log("hello 2");
            return <h1>No requests found</h1>;
        } 


    return (<div className=" text-center my-10 w-2/3 mx-auto">
        <h1 className="text-bold  text-white text-3xl">Requests</h1>
       {requests.map(request=>{
        const {_id,firstName,lastName,photoUrl,age,gender,about}=request.fromUserId;
        return (
            <div key={_id} className="flex justify-between items-center flex m-4 p-4  rounded-lg bg-base-300">
                <div >
                   <img alt="photo" className="w-20 h-20 rounded-2xl" src={photoUrl}/>
                </div>
                <div className="text-left mx-4">
                   <h2 className="font-bold text-xl">{firstName+" "+lastName}</h2>
                   {age&&gender&&<p>{age+","+gender}</p>}
                   <p>{about}</p>
                   </div>
                   <div>
                    <button className="btn btn-primary mx-2" onClick={()=>reviewRequest("rejected",request._id)}>Reject</button>
                    <button className="btn btn-secondary mx-2" onClick={()=>reviewRequest("accepted",request._id)}>Accept</button>

                    </div>
            </div>
        )
       })} 
    </div>);
}

export default Requests;