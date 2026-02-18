
import React, { useEffect, useState } from "react";
import { API } from "../api";
import { useParams } from "react-router-dom";

export default function CourseDetails() {
  const { id } = useParams();
  const [course, setCourse] = useState({});

  useEffect(() => {
    API.get(`/courses/${id}`).then(res => setCourse(res.data));
  }, []);

  const getCert = () => {
    const token = localStorage.getItem("token");

    fetch(`http://localhost:5000/certificate/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.blob())
      .then(blob => window.open(URL.createObjectURL(blob)));
  };

  return (
    <div className="course-box">
      <h2>{course.title}</h2>
      <p>{course.description}</p>
      <p>Instructor: {course.instructor}</p>

      <button onClick={getCert}>Get Certificate</button>
    </div>
  );
}