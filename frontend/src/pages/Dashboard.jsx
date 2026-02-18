
import React, { useEffect, useState } from "react";
import { API } from "../api";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    API.get("/courses").then(res => setCourses(res.data));
  }, []);

  return (
    <>
      <div className="header">Dashboard</div>
      <div className="container">
        <div className="grid">
          {courses.map(c => (
            <Link key={c._id} to={`/course/${c._id}`} className="card">
              <h3>{c.title}</h3>
              <p>{c.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}