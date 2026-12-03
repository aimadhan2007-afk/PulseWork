
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSignup = async (e) => {

        e.preventDefault();

        try {

            const response = await fetch(
                "http://localhost:5000/api/auth/signup",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    credentials: "include",

                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message);
                return;
            }

            navigate("/user");

        } catch (error) {

            setMessage("Server connection failed");

        }

    };

    return (

        <div className="auth-container">

            <form className="auth-card" onSubmit={handleSignup}>

                <h1>Create Account</h1>

                <p>Sign up to get started</p>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleChange}
                    minLength={6}
                    required
                />

                <button type="submit">
                    Sign Up
                </button>

                {message && <p className="message">{message}</p>}

                <p>
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </p>

            </form>

        </div>

    );

}

export default Signup;
