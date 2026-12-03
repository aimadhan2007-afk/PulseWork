import {useContext} from "react";
import UserContext from "../UserContext";

function Profile() {
  
    const {username, email} = useContext(UserContext)
  return (
    <>
    <h2> Hello {username}</h2>
    <h3> Email: {email}</h3>
    </>
  );
}

export default Profile;