
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminProfile() {

    const [users, setUsers] = useState([]);

    const navigate = useNavigate();

    const fetchUsers = async () => {

        try {

            const response = await fetch(
                "http://localhost:5000/api/auth/admin/users",
                {
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (response.ok) {
                setUsers(data.users);
            }

        } catch (error) {

            console.log("Unable to fetch users");

        }

    };

    useEffect(() => {

        fetchUsers();

    }, []);

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this user?"
        );

        if (!confirmDelete) return;

        try {

            const response = await fetch(
                `http://localhost:5000/api/auth/admin/users/${id}`,
                {
                    method: "DELETE",
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (response.ok) {

                alert(data.message);

                setUsers(users.filter(user => user._id !== id));

            } else {

                alert(data.message);

            }

        } catch (error) {

            alert("Unable to delete user");

        }

    };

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

        <div className="admin-container">

            <div className="admin-header">

                <h1>Admin Profile</h1>

                <button onClick={handleLogout}>
                    Logout
                </button>

            </div>

            <h2>Registered Users</h2>

            {users.length === 0 ? (

                <p>No users registered</p>

            ) : (

                <table>

                    <thead>

                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Action</th>
                        </tr>

                    </thead>

                    <tbody>

                        {users.map((user) => (

                            <tr key={user._id}>

                                <td>{user.name}</td>

                                <td>{user.email}</td>

                                <td>
                                    <button
                                        className="delete-btn"
                                        onClick={() => handleDelete(user._id)}
                                    >
                                        Delete
                                    </button>
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            )}

        </div>

    );

}

export default AdminProfile;
