import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="center-box">
      <h2>Premium Technical Institute</h2>
      <p>Learn technology. Get certified.</p>

      <Link to="/register">
        <button style={{ marginTop: "20px" }}>Register</button>
      </Link>

      <Link to="/login">
        <button style={{ marginTop: "10px" }}>Login</button>
      </Link>
    </div>
  );
}