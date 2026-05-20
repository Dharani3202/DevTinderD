import { useSelector } from "react-redux";
import EditProfile from "./EditProfile";
import UserCard from "./UserCard";
const Profile=()=>
{
    const user=useSelector((store)=>store.user);
    return user &&(<div className="flex justify-center my-10 items-stretch gap-10">
        <EditProfile user={user} className="mx-10"/>
        <UserCard user={user}/>

    </div>
    );
}
export default Profile;