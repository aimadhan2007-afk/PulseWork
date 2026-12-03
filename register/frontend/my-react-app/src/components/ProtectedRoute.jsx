
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const checkAuth = async () => {

            try {

                const response = await fetch(
                    "http://localhost:5000/api/auth/me",
                    {
                        credentials: "include"
                    }
                );

                if (!response.ok) {
                    setUser(null);
                } else {

                    const data = await response.json();
                    setUser(data.user);

                }

            } catch (error) {

                setUser(null);

            } finally {

                setLoading(false);

            }

        };

        checkAuth();

    }, []);

    if (loading) {
        return <h2 className="loading">Checking Authentication...</h2>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (user.role !== role) {
        return <Navigate
            to={user.role === "admin" ? "/admin" : "/user"}
            replace
        />;
    }

    return children;

}

export default ProtectedRoute;
