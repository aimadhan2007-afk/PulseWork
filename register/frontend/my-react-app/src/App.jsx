
import { Routes, Route, Navigate } from "react-router-dom";

import Signup from "./pages/Signup";
import Login from "./pages/Login";
import UserProfile from "./pages/UserProfile";
import AdminProfile from "./pages/AdminProfile";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {

    return (

        <Routes>

            <Route path="/" element={<Navigate to="/login" />} />

            <Route path="/signup" element={<Signup />} />

            <Route path="/login" element={<Login />} />

            <Route
                path="/user"
                element={
                    <ProtectedRoute role="user">
                        <UserProfile />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/admin"
                element={
                    <ProtectedRoute role="admin">
                        <AdminProfile />
                    </ProtectedRoute>
                }
            />

            <Route path="*" element={<Navigate to="/login" />} />

        </Routes>

    );

}

export default App;
