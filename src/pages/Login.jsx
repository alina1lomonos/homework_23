import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [token, setToken] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (token.trim()) {
      dispatch(login(token));
      navigate("/profile");
    }
  };

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h2>Login Page</h2>
      <form onSubmit={handleSubmit}>
        <input
          style={{ padding: "8px", marginRight: "10px" }}
          type="text"
          placeholder="Enter token"
          value={token}
          onChange={(e) => setToken(e.target.value)}
        />
        <button style={{ padding: "8px 16px" }} type="submit">
          Login
        </button>
      </form>
    </div>
  );
}
