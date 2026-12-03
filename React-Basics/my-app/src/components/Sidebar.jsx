import {useContext} from "react";
import UserContext from "../UserContext";
function Sidebar() {
  const age = useContext(UserContext)
  return (
    <>
    <h2> My Age: {age}</h2>
    </>
  );
}

export default Sidebar