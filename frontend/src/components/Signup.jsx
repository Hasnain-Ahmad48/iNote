import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Signup = () => {
    const [credentials, setCredentials] = useState({ username: "", email: "", password: "" });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // 1. API Call to Create User
            const res = await axios.post('http://localhost:5000/api/auth/createuser', {
                username: credentials.username,
                email: credentials.email,
                password: credentials.password
            });

            // 2. Success: Token save karo aur Home page par bhejo
            localStorage.setItem('token', res.data.authToken);
            alert("Account Created Successfully!");
            navigate('/');

        } catch (error) {
            console.error(error);
            alert("Email already exists or Invalid details");
        }
    }

    const onChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value })
    }

    return (
        <div className="card p-4 mx-auto mt-5" style={{ maxWidth: "500px" }}>
            <h2 className='text-center mb-4'>Create an Account</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label>Name</label>
                    <input type="text" className="form-control" name="username" 
                        onChange={onChange} required minLength={3} />
                </div>
                <div className="mb-3">
                    <label>Email</label>
                    <input type="email" className="form-control" name="email" 
                        onChange={onChange} required />
                </div>
                <div className="mb-3">
                    <label>Password</label>
                    <input type="password" className="form-control" name="password" 
                        onChange={onChange} required minLength={5} />
                </div>
                <button type="submit" className="btn btn-success w-100">Sign Up</button>
            </form>
        </div>
    )
}

export default Signup