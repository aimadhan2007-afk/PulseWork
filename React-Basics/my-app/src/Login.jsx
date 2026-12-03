import { useNavigate } from  "react-router-dom"
import ProtectedRoute from "./components/ProtectedRoute";
function Login() {
    const navigate = useNavigate();
    function handleLogin() {
        localStorage.setItem("isLoggedIn", "true");
        navigate("/tasks");
    }
    return (
        <div>
            <h1>
                Willkommen zu Login Seite ...!!
            </h1>
            <button onClick={handleLogin}>
                Login
            </button>
        </div>
    )
}
export default Login;