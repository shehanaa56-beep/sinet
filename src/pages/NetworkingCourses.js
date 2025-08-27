import React from "react";

function NetworkingCourses() {
  const courses = [
    { name: "CCNA 200-301", emi: "₹ 7500" },
    { name: "CCNP Enterprise", emi: "₹ 12,500" },
    { name: "Azure AZ-104", emi: "₹ 9000" },
    { name: "Fortinet", emi: "₹ 7500" },
    { name: "VMWare VCA", emi: "₹ 9000" },
    { name: "DevOps AWS", emi: "₹ 15000" },
  ];

  return (
    <div className="network-container">
      <h2>Sinet Networking Institute Welcomes You!</h2>
      <p>Please select your course to know details..</p>

      <div className="network-hot-banner">
        <h2>Hot Courses</h2>
      </div>

      <div className="network-courses-grid">
        {courses.map((course, index) => (
          <div key={index} className="network-course-card">
            <h3>{course.name}</h3>
            <p className="network-emi">Emi {course.emi}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NetworkingCourses;
