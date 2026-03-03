import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        const res = await axios.get("http://localhost:5000/users");
        const user = res.data.find(
            u => u.email === email && u.password === password
        );

        if (user) {
            dispatch({ type: "LOGIN", payload: user });
            navigate("/");
        } else {
            alert("Invalid Credentials");
        }
    };

    return (
        <div className="container mt-5">
            <div className="card card-custom p-4 mx-auto" style={{ maxWidth: "400px" }}>
                <h3>Login</h3>
                <form onSubmit={handleLogin}>
                    <input className="form-control mb-2"
                        placeholder="Email"
                        onChange={e => setEmail(e.target.value)}
                    />
                    <input className="form-control mb-2"
                        type="password"
                        placeholder="Password"
                        onChange={e => setPassword(e.target.value)}
                    />
                    <button className="btn btn-primary-custom w-100">
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}