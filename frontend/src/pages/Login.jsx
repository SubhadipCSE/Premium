
import React, { useState } from "react";

import { API } from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [data, setData] = useState({});
  const navigate = useNavigate();

  const submit = async () => {
    const res = await API.post("/auth/login", data);
    localStorage.setItem("token", res.data.token);
    navigate("/dashboard");
  };

  return (
    <div className="center-box">
      <h2>Login</h2>
      <input placeholder="Email" onChange={e=>setData({...data, email:e.target.value})}/>
      <input placeholder="Password" type="password" onChange={e=>setData({...data, password:e.target.value})}/>
      <button onClick={submit}>Login</button>
    </div>
  );
}