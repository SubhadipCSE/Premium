
import React, { useState } from "react";
import { API } from "../api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [data, setData] = useState({});
  const navigate = useNavigate();

  const submit = async () => {
    await API.post("/auth/register", data);
    alert("Registered!");
    navigate("/login");
  };

  return (
    <div className="center-box">
      <h2>Register</h2>
      <input placeholder="Name" onChange={e=>setData({...data, fullName:e.target.value})}/>
      <input placeholder="Email" onChange={e=>setData({...data, email:e.target.value})}/>
      <input placeholder="Password" type="password" onChange={e=>setData({...data, password:e.target.value})}/>
      <button onClick={submit}>Register</button>
    </div>
  );
}