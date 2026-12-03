
import { useNavigate } from "react-router-dom";

function UserProfile() {

    const navigate = useNavigate();

    const handleLogout = async () => {

        await fetch(
            "http://localhost:5000/api/auth/logout",
            {
                method: "POST",
                credentials: "include"
            }
        );

        navigate("/login");

    };

    return (

        <div className="profile-container">

            <h1>Welcome to User Profile</h1>

            <button onClick={handleLogout}>
                Logout
            </button>

        </div>

    );

}

export default UserProfile;
