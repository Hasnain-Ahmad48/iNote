import React, {useState} from "react";

import axios from "axios";
import {useNavigate} from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async e => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });
      localStorage.setItem("token", res.data.authToken);
      alert("Login Successfully");
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Invalid credential");
    }
  };

  return (
    <div
      className="card p-4 mx-auto"
      style={{maxWidth: "500px"}}
    >
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            className="form-control"
            onChange={e => setEmail(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label>Password</label>
          <input
            type="password"
            className="form-control"
            onChange={e => setPassword(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary w-100"
        >
          submit
        </button>
      </form>
    </div>
  );
};

export default Login;
